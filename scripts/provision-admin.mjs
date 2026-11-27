import { createClient } from '@supabase/supabase-js';
// Supply {"password":"..."} on stdin, or ADMIN_INITIAL_PASSWORD in a private shell.
// The password is never logged, written to source, or bundled into the website.
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
let input = ''; if (!process.stdin.isTTY) { for await (const chunk of process.stdin) input += chunk; }
const password = process.env.ADMIN_INITIAL_PASSWORD || (input.trim() ? JSON.parse(input).password : '');
const email = 'godsonministriesap@gmail.com';
const { data: users, error: listError } = await db.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (listError) throw new Error(listError.message);
let user = users.users.find(u => u.email?.toLowerCase() === email);
const previous = users.users.find(u => u.email?.toLowerCase() === 'godsonapngo@gmail.com');
if (!user && previous) {
  const { data, error } = await db.auth.admin.updateUserById(previous.id, { email, email_confirm: true, ...(password ? { password } : {}) });
  if (error) throw new Error(error.message);
  user = data.user;
} else if (user && password) {
  const { data, error } = await db.auth.admin.updateUserById(user.id, { password, email_confirm: true });
  if (error) throw new Error(error.message);
  user = data.user;
}
if (!user) {
  if (!password || password.length < 8) throw new Error('Provide the initial password privately through stdin.');
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true, app_metadata: { godson_admin: true, must_change_password: true } });
  if (error) throw new Error(error.message); user = data.user;
}
const { error } = await db.from('admin_users').upsert({ user_id: user.id, display_name: 'Godson Administrator' });
if (error) { console.error('Auth account is ready. Apply the SQL migration to finish administrator membership:', error.message); process.exit(2); }
console.log('Administrator account and membership are ready. Change the initial password in Account & Security.');
