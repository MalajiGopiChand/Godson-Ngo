import { createClient } from '@supabase/supabase-js';
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const archive = JSON.parse(await readFile(new URL('../lib/press-archive.json', import.meta.url), 'utf8'));
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const localDir = new URL('../public/media/archive/', import.meta.url); await mkdir(localDir,{recursive:true});
const temp = process.env.TEMP || 'C:/Users/Gopi/AppData/Local/Temp';
const manifest=[]; const localItems=[]; const uploaded=new Map();
async function asset(id,name){
 const filename=`${name}.jpg`;const bytes=await readFile(path.join(temp,`codex-clipboard-${id}.jpg`));const sha=createHash('sha256').update(bytes).digest('hex');
 if(uploaded.has(sha)){manifest.push({attachment:id,duplicate_of:uploaded.get(sha).filename,sha256:sha});return uploaded.get(sha);}
 await copyFile(path.join(temp,`codex-clipboard-${id}.jpg`),new URL(filename,localDir));
 const object=`press-archive/${filename}`;const{error}=await db.storage.from('godson-media').upload(object,bytes,{contentType:'image/jpeg',upsert:true});if(error)throw new Error(error.message);
 const entry={filename,local:`/media/archive/${filename}`,url:`/api/media/${object}`};uploaded.set(sha,entry);manifest.push({attachment:id,filename,sha256:sha});return entry;
}
const{data:existing,error:existingError}=await db.from('content_items').select('module,slug');if(existingError)throw existingError;
const known=new Set(existing.map(i=>`${i.module}/${i.slug}`));let added=0;
async function add(module,slug,data,localData,position){localItems.push({module,slug,position,data:localData});if(known.has(`${module}/${slug}`))return;const{error}=await db.from('content_items').insert({module,slug,position,payload:data,published_data:data});if(error)throw new Error(error.message);added++;}
for(let i=0;i<archive.length;i++){
 const item=archive[i];const image=await asset(item.id,item.slug);
 const data={title:item.title,original_title:item.original_title,newspaper:item.publisher,date:item.date||'',page:item.page||'',category:item.category,description:item.summary,body:item.body||`${item.summary}\n\nOpen the supplied original Telugu clipping below to read the full report.`,source_note:item.note||'Summary based on the newspaper clipping supplied by Godson Social Service Society.',url:item.url||'',image:image.url,clipping:image.url,featured:Boolean(item.featured)};
 await add('news',item.slug,data,{...data,image:image.local,clipping:image.local},i);
}
const photos=[
 ['44b6bd77-b962-4613-b4fb-0ade2f2605ea','community-awareness-gathering','A community comes together','Participants seated at a community awareness gathering','Community'],
 ['f24d0041-1062-451b-b860-8191cd0bf3f7','plant-awareness-session','Sharing knowledge, growing together','A speaker addressing a medicinal-plant awareness programme','Environment'],
 ['9d3f707f-d6cd-493b-9d9e-0636f089fd0a','community-health-registration','Care begins with a conversation','Community members registering during a health-care activity','Health camps'],
 ['440cec80-d8b3-43c4-9b58-df3b9d769c92','adarana-shared-meal','Care, dignity and a shared meal','A shared meal with elders at Adarana Old Age Home','Elder care'],
 ['86149b32-a9be-4fc7-bc76-92e5a6efa511','community-recognition','Recognising a spirit of service','A community recognition and felicitation moment','Recognition'],
 ['bfeb22e9-7054-433c-acd9-f99f961dfe32','eye-camp-poster-april-2026','Eye-care camp · 21 April 2026','Archived Godson eye-care camp poster dated 21 April 2026','Archived events'],
];
for(let i=0;i<photos.length;i++){const[id,slug,title,alt,category]=photos[i];const img=await asset(id,slug);const data={title,alt,category,album:'community-stories',image:img.url,featured:['adarana-shared-meal','community-health-registration','plant-awareness-session'].includes(slug)};await add('gallery',slug,data,{...data,image:img.local},6+i);}
await add('albums','community-stories',{title:'Care in our community',description:'Community care, awareness and moments of service',image:'/api/media/press-archive/adarana-shared-meal.jpg'},{title:'Care in our community',description:'Community care, awareness and moments of service',image:'/media/archive/adarana-shared-meal.jpg'},1);
await asset('11d2901e-a3ba-46c6-807f-3a1215a18143','medical-camp-supplied-copy');await asset('09c156b7-b5b9-45a8-ae24-81d47e50e76f','sakshi-supplied-copy');
async function merge(module,slug,changes){const{data:row,error}=await db.from('content_items').select('*').eq('module',module).eq('slug',slug).single();if(error)throw error;const{error:updateError}=await db.from('content_items').update({payload:{...row.payload,...changes},published_data:row.published_data?{...row.published_data,...changes}:null}).eq('id',row.id);if(updateError)throw updateError;}
await merge('settings','website',{instagram:'https://www.instagram.com/godsonsocialservicesociety/',facebook:'https://www.facebook.com/profile.php?id=61596722472543',linkedin:'https://www.linkedin.com/in/godsonsocialservicesociety/'});
await merge('services','adarana-old-age-home',{image:'/api/media/press-archive/adarana-shared-meal.jpg',gallery:['/api/media/press-archive/community-health-registration.jpg','/api/media/press-archive/adarana-sub-collector-visit-prajabhoomi-2026.jpg']});

await add('statistics','planting-target',{title:'Planting target',number:12000,suffix:'+',description:'A future goal for a greener community',is_target:true},{title:'Planting target',number:12000,suffix:'+',description:'A future goal for a greener community',is_target:true},3);
const seedPath=new URL('../lib/seed.json',import.meta.url);let seed=JSON.parse(await readFile(seedPath,'utf8'));for(const item of localItems)if(!seed.some(s=>s.module===item.module&&s.slug===item.slug))seed.push(item);
for(const item of seed){if(item.module==='settings')Object.assign(item.data,{instagram:'https://www.instagram.com/godsonsocialservicesociety/',facebook:'https://www.facebook.com/profile.php?id=61596722472543',linkedin:'https://www.linkedin.com/in/godsonsocialservicesociety/'});if(item.module==='services'&&item.slug==='adarana-old-age-home')Object.assign(item.data,{image:'/media/archive/adarana-shared-meal.jpg',gallery:['/media/archive/community-health-registration.jpg','/media/archive/adarana-sub-collector-visit-prajabhoomi-2026.jpg']});if(item.module==='leadership'&&item.slug==='co-founder')Object.assign(item.data,{title:'Our co-founder',role:'Co-founder'});}
await writeFile(seedPath,JSON.stringify(seed,null,2)+'\n');await writeFile(new URL('../lib/press-asset-manifest.json',import.meta.url),JSON.stringify(manifest,null,2)+'\n');
console.log(`Imported ${added} content items. Reviewed ${manifest.length} attachments; ${uploaded.size} unique images. Duplicate copies were consolidated.`);
