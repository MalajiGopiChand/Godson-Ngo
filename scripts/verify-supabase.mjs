import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import assert from 'node:assert/strict';
let input='';for await(const chunk of process.stdin)input+=chunk;
const {password}=JSON.parse(input);
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const anon=createClient(url,key,{auth:{persistSession:false}});
const jar=new Map();
const admin=createServerClient(url,key,{cookies:{getAll:()=>[...jar].map(([name,value])=>({name,value})),setAll:items=>items.forEach(c=>jar.set(c.name,c.value))}});
const{data:login,error:loginError}=await admin.auth.signInWithPassword({email:'godsonministriesap@gmail.com',password});assert.ifError(loginError);
const{data:allowed,error:roleError}=await admin.rpc('is_admin');assert.ifError(roleError);assert.equal(allowed,true);
console.log('PASS: administrator sign-in and membership');
const{data:publicItems,error:readError}=await anon.from('published_content').select('id,module,slug');assert.ifError(readError);assert.ok(publicItems.length>0);
console.log(`PASS: ${publicItems.length} published items available publicly`);
const{error:rawError}=await anon.from('content_items').select('*');assert.ok(rawError,'Anonymous users must not read raw drafts');
const{error:writeError}=await anon.from('content_items').insert({module:'news',slug:'unauthorised-test',payload:{title:'denied'}});assert.ok(writeError,'Anonymous writes must be rejected');
console.log('PASS: anonymous draft access and writes denied');
let id;const objectPath=`verification/${crypto.randomUUID()}.png`;
try{
 const slug=`internal-check-${Date.now()}`;
 const{data:draft,error}=await admin.from('content_items').insert({module:'news',slug,payload:{title:'Internal verification — private draft'},position:9999}).select().single();assert.ifError(error);id=draft.id;
 const{data:leak,error:leakError}=await anon.from('published_content').select('id').eq('id',id);assert.ifError(leakError);assert.equal(leak.length,0);
 const{error:updateError}=await admin.from('content_items').update({payload:{title:'Internal verification — updated private draft'}}).eq('id',id);assert.ifError(updateError);
 console.log('PASS: administrator draft creation/update; no draft visible publicly');
 const bytes=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l1sAAAAASUVORK5CYII=','base64');
 const{error:uploadError}=await admin.storage.from('godson-media').upload(objectPath,bytes,{contentType:'image/png'});assert.ifError(uploadError);
 const{error:privateError}=await anon.storage.from('godson-media').createSignedUrl(objectPath,60);assert.ok(privateError,'Draft media must be private');
 console.log('PASS: administrator uploads work; unpublished media stays private');
 if(process.env.PREVIEW_URL){const cookie=[...jar].map(([name,value])=>`${name}=${value}`).join('; ');const r=await fetch(process.env.PREVIEW_URL+'/admin/dashboard',{headers:{Cookie:cookie},redirect:'manual'});assert.equal(r.status,200);const text=await r.text();assert.ok(text.includes('Welcome, Admin'));console.log('PASS: authenticated dashboard renders');}
}finally{
 if(id){const{error}=await admin.from('content_items').delete().eq('id',id);assert.ifError(error);}
 const{error}=await admin.storage.from('godson-media').remove([objectPath]);assert.ifError(error);
 await admin.auth.signOut();
 console.log('Verification drafts and uploaded test media removed.');
}
