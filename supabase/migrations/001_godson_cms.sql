-- Run once in your Supabase SQL Editor. No passwords or private keys belong here.
begin;
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Godson Administrator',
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;
grant all on public.admin_users to service_role;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()))
    and (not exists(select 1 from auth.mfa_factors where user_id = (select auth.uid()) and status = 'verified')
      or (select auth.jwt()->>'aal') = 'aal2');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;
drop policy if exists "Administrators can read membership" on public.admin_users;
create policy "Administrators can read membership" on public.admin_users for select to authenticated using (public.is_admin());
-- Membership changes require the service role / SQL Editor. Clients cannot promote themselves.
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  module text not null check (module in ('settings','pages','sliders','services','gallery','albums','news','social','videos','leadership','statistics')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object'),
  published_data jsonb check (published_data is null or jsonb_typeof(published_data) = 'object'),
  position integer not null default 0 check (position >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (module, slug)
);
alter table public.content_items enable row level security;
drop policy if exists "Administrator content access" on public.content_items;
create policy "Administrator content access" on public.content_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.content_items to authenticated;
revoke all on public.content_items from anon;
-- This owner-executed view exposes only published snapshots, never draft payloads.
create or replace view public.published_content with (security_barrier = true) as
  select id, module, slug, published_data as data, position from public.content_items where published_data is not null;
grant select on public.published_content to anon, authenticated;
create table if not exists public.activity_logs (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  action text not null, module text not null, title text not null,
  created_at timestamptz not null default now()
);
alter table public.activity_logs enable row level security;
drop policy if exists "Administrators read audit history" on public.activity_logs;
create policy "Administrators read audit history" on public.activity_logs for select to authenticated using (public.is_admin());
grant select on public.activity_logs to authenticated;
revoke insert, update, delete on public.activity_logs from anon, authenticated;
create or replace function public.audit_content() returns trigger language plpgsql security definer set search_path = '' as $$
declare item public.content_items; operation text;
begin
  if TG_OP = 'DELETE' then item := OLD; operation := 'Deleted';
  else item := NEW;
    if TG_OP = 'INSERT' then operation := 'Created';
    elsif NEW.published_data is null and OLD.published_data is not null then operation := 'Unpublished';
    elsif NEW.published_data is distinct from OLD.published_data then operation := 'Published';
    else operation := 'Saved draft'; end if;
  end if;
  insert into public.activity_logs(user_id,action,module,title) values (auth.uid(),operation,item.module,coalesce(item.payload->>'title',item.slug));
  if TG_OP = 'DELETE' then return OLD; end if;
  NEW.updated_at := now(); return NEW;
end; $$;
drop trigger if exists content_audit on public.content_items;
create trigger content_audit before insert or update or delete on public.content_items for each row execute function public.audit_content();
-- Media remains private until referenced by a published snapshot.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('godson-media','godson-media',false,10485760,array['image/jpeg','image/png','image/webp','image/gif','application/pdf'])
on conflict(id) do nothing;
create or replace function public.is_published_media(object_path text) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.content_items where published_data is not null and
    jsonb_path_exists(published_data, '$.** ? (@ == $url)', jsonb_build_object('url', '/api/media/' || object_path)));
$$;
revoke all on function public.is_published_media(text) from public;
grant execute on function public.is_published_media(text) to anon, authenticated;
drop policy if exists "Published media read" on storage.objects;
create policy "Published media read" on storage.objects for select to anon, authenticated using (bucket_id = 'godson-media' and (public.is_admin() or public.is_published_media(name)));
drop policy if exists "Administrator media upload" on storage.objects;
create policy "Administrator media upload" on storage.objects for insert to authenticated with check (bucket_id = 'godson-media' and public.is_admin());
drop policy if exists "Administrator media update" on storage.objects;
create policy "Administrator media update" on storage.objects for update to authenticated using (bucket_id = 'godson-media' and public.is_admin()) with check (bucket_id = 'godson-media' and public.is_admin());
drop policy if exists "Administrator unused media deletion" on storage.objects;
create policy "Administrator unused media deletion" on storage.objects for delete to authenticated using (bucket_id = 'godson-media' and public.is_admin() and not public.is_published_media(name));
-- Claim only the explicitly provisioned account. Never authorize based on user-editable metadata.
insert into public.admin_users(user_id,display_name) select id,'Godson Administrator' from auth.users where lower(email) = 'godsonministriesap@gmail.com' on conflict(user_id) do nothing;
create or replace function public.reorder_content(ids uuid[]) returns void language plpgsql security invoker set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Administrator access required'; end if;
  update public.content_items c set position = ord.n - 1 from unnest(ids) with ordinality as ord(id,n) where c.id = ord.id;
end; $$;
revoke all on function public.reorder_content(uuid[]) from public;
grant execute on function public.reorder_content(uuid[]) to authenticated;
commit;

