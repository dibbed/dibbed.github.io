/** Generate indexable, route-specific static entrypoints from reviewed content.
 * React replaces the HTML root at runtime; static fallback remains useful without JS.
 */
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
const root=resolve(import.meta.dirname,"..");
const dist=join(root,"dist");
const registry=JSON.parse(await readFile(join(root,"src/data/portfolio-content.json"),"utf8"));
const template=await readFile(join(dist,"index.html"),"utf8");
const identity=JSON.parse(await readFile(join(root,"src/data/identity.json"),"utf8"));
const fontCSS=(await readFile(join(dist,"fonts/fonts.css"),"utf8")).replaceAll('url("./','url("/fonts/');
const origin=registry.profile.site.replace(/\/$/,"");
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const repo=p=>"https://github.com/dibbed/"+p.repo;
const featured=registry.projects.filter(p=>p.featured);
const routes=[];
const href=(url,label)=>'<a href="'+esc(url)+'">'+esc(label)+'</a>';
const shortDescription=s=>{const chars=Array.from(s??"");if(chars.length<=155)return chars.join("");const trimmed=chars.slice(0,152).join("");const end=trimmed.lastIndexOf(" ");return (end>90?trimmed.slice(0,end):trimmed)+"…";};
const person={"@type":"Person","@id":origin+"/#person",name:identity.name,alternateName:identity.alternateName,url:origin+"/",jobTitle:registry.profile.title,description:identity.description.en,sameAs:identity.links.map(link=>link.url)};
const ld=entity=>'<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org",...entity}).replaceAll("<","\\u003c")+'</script>';
const alternates=alt=>'<link rel="alternate" hreflang="en" href="'+origin+alt.en+'"><link rel="alternate" hreflang="fa" href="'+origin+alt.fa+'"><link rel="alternate" hreflang="x-default" href="'+origin+alt.en+'">';
function standalone({path,lang,title,description,body,image="og-card.png",alternate,script="",entity,schemaType="WebPage"}) {
  const url=origin+path;
  const desc=shortDescription(description);
  return '<!doctype html><html lang="'+lang+'" dir="'+(lang==="fa"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+url+'">'+(alternate?alternates(alternate):'')+'<meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+url+'"><meta property="og:locale" content="'+(lang==="fa"?"fa_IR":"en_US")+'"><meta property="og:image" content="'+origin+'/'+image+'"><meta property="og:image:alt" content="'+esc(title)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(desc)+'"><meta name="twitter:image" content="'+origin+'/'+image+'"><link rel="stylesheet" href="/try/style.css">'+ld({"@type":schemaType,name:title,url,inLanguage:lang,description:desc,author:person,...(entity?{mainEntity:entity}:{})})+script+'</head><body><main>'+body+'</main></body></html>';
}
async function writeStandalone(options) {
  const dir=join(dist,options.path.slice(1));await mkdir(dir,{recursive:true});await writeFile(join(dir,"index.html"),standalone(options),"utf8");routes.push(options.path);
}

const page=async ({path,lang="en",title,description,body,image="og-card.png",alternate,entity,profilePage=false})=>{
  description=shortDescription(description);
  const canonical=origin+path;
  const fa=lang==="fa";
  let html=template.replace(/<html lang="en">/,'<html lang="'+lang+'" dir="'+(fa?"rtl":"ltr")+'">');
  const fonts=fa?["vazirmatn-arabic-wght-normal.woff2","vazirmatn-latin-wght-normal.woff2"]:["inter-latin-wght-normal.woff2"];
  html=html.replace(/<link rel="stylesheet" href="\/fonts\/fonts\.css"\s*\/?>/,fonts.map(f=>'<link rel="preload" href="/fonts/'+f+'" as="font" type="font/woff2" crossorigin>').join("")+"<style>"+fontCSS+"</style>");
  const field=(pattern,value)=>{if(!pattern.test(html))throw Error("Missing metadata field "+pattern);html=html.replace(pattern,()=>value)};
  field(/<title>[^<]*<\/title>/,"<title>"+esc(title)+"</title>");
  field(/<link rel="canonical" href="[^"]+"\s*\/>/,'<link rel="canonical" href="'+canonical+'" />'+(alternate?alternates(alternate):''));
  html=html.replace("</head>",'<meta property="og:locale" content="'+(fa?"fa_IR":"en_US")+'">'+(profilePage?ld({"@type":"ProfilePage","@id":canonical+"#profile",name:title,url:canonical,inLanguage:lang,description,mainEntity:person}):entity?ld({"@type":"WebPage",name:title,url:canonical,inLanguage:lang,description,author:person,mainEntity:entity}):'')+"</head>");
  for(const [key,value] of [["description",description],["twitter:title",title],["twitter:description",description],["twitter:image",origin+"/"+image]]){
    field(new RegExp('<meta name="'+key+'" content="[^"]*"\\s*/>'),'<meta name="'+key+'" content="'+esc(value)+'" />');
  }
  for(const [key,value] of [["og:title",title],["og:description",description],["og:url",canonical],["og:image",origin+"/"+image],["og:image:alt",title]]){
    field(new RegExp('<meta property="'+key+'" content="[^"]*"\\s*/>'),'<meta property="'+key+'" content="'+esc(value)+'" />');
  }
  field(/<div id="root"><\/div>/,'<div id="root"><main style="max-width:760px;margin:3rem auto;padding:1.5rem;font-family:system-ui;line-height:1.7">'+body+'</main></div>');
  const dir=join(dist,path.slice(1));await mkdir(dir,{recursive:true});await writeFile(join(dir,"index.html"),html,"utf8");
  routes.push(path);
};
const homeBody=lang=>{
  const fa=lang==="fa";
  return '<h1>'+esc(fa?"علی خلیلی (Dibbed / ItsDibbed)":"Ali Khalili (Dibbed / ItsDibbed)")+'</h1><p>'+esc(identity.intro[lang])+'</p><p>'+esc(fa?"توسعه‌دهنده بک‌اند پایتون | هوش مصنوعی و اتوماسیون":registry.profile.title)+'</p><p>'+esc(registry.profile.summary[lang])+'</p><h2>'+esc(fa?"همکاری با من":"Work with me")+'</h2><p>'+esc(registry.profile.availability[lang])+'</p><p>'+href("mailto:"+registry.profile.email,fa?"ایمیل":"Email")+' · '+identity.links.map(link=>href(link.url,link.displayLabel??link.label)).join(" · ")+'</p><p>'+href(fa?"/fa/about/":"/about/",fa?"درباره علی خلیلی":"About Ali Khalili")+' · '+href(fa?"/fa/creator/":"/creator/",fa?"هویت هنری ItsDibbed":"ItsDibbed creator identity")+'</p><h2>'+esc(fa?"رزومه‌ها":"Resumes")+'</h2><ul>'+registry.resumes.map(c=>"<li>"+href("/"+c.file,c.title[lang])+" · "+href("/"+c.file.replace(/\.pdf$/,".txt"),fa?"متن":"Text")+"</li>").join("")+'</ul><h2>'+esc(fa?"پروژه‌های منتخب":"Featured projects")+'</h2><ul>'+featured.map(p=>"<li>"+href((fa?"/fa":"")+"/case-studies/"+p.caseSlug+"/",p.name)+" — "+esc(p.summary[lang])+"</li>").join("")+'</ul><p>'+href(fa?"/fa/try/":"/try/",fa?"نمونه‌های واقعی":"Try real samples")+' · '+href(fa?"/fa/guides/":"/guides/",fa?"راهنمای پروژه‌ها":"Project guides")+' · '+href(fa?"/":"/fa/",fa?"English":"فارسی")+'</p><h2>'+esc(fa?"تجربه تجاری":"Commercial engineering")+'</h2><ul>'+registry.commercialCases.map(c=>"<li>"+href((fa?"/fa":"")+"/commercial/"+c.slug+"/",c.title[lang])+"</li>").join("")+'</ul><h2>'+esc(fa?"پژوهش":"Research")+'</h2><ul>'+registry.projects.filter(p=>p.finding).map(p=>"<li>"+href((fa?"/fa":"")+"/research/"+p.repo+"/",p.name)+" — "+esc(p.finding[lang])+"</li>").join("")+'</ul>';
};
for(const lang of ["en","fa"])await page({path:lang==="fa"?"/fa/":"/",lang,title:lang==="fa"?"علی خلیلی (Dibbed / ItsDibbed) | توسعه‌دهنده و سازنده محتوا":"Ali Khalili (Dibbed / ItsDibbed) | Python Developer & Creator",description:identity.description[lang],body:homeBody(lang),alternate:{en:"/",fa:"/fa/"},profilePage:true});

// Dedicated, crawlable identity pages. Both languages reference the same Person @id.
const aboutCopy = {
  en: {
    title: "About Ali Khalili (Dibbed / ItsDibbed)",
    description: "About Ali Khalili, also known as Dibbed and ItsDibbed: Python backend developer, psychology student and Persian animated comedy creator.",
    body: '<nav>'+href("/","Home")+' · '+href("/creator/","ItsDibbed creator identity")+'</nav><h1>About Ali Khalili</h1><p>Ali Khalili is publicly known as Dibbed and ItsDibbed. He works on Python backend engineering, developer tools, AI-assisted systems and automation, while studying psychology.</p><h2>Engineering</h2><p>His public work includes backend systems, multi-tenant retrieval, speech synthesis tooling, computer-use tools for AI agents, and Telegram media systems. Project status and limitations are documented in the relevant repositories.</p><h2>Psychology and research</h2><p>He studies psychology and conducts exploratory, reproducible analyses using public cognitive-task datasets. These projects are research software and are not clinical or diagnostic tools.</p><h2>Creator work</h2><p>As ItsDibbed, he creates Persian animated comedy and short-form videos.</p><h2>Official profiles</h2><ul>'+identity.links.map(link=>'<li>'+href(link.url,link.label)+'</li>').join("")+'</ul><p>'+href("/creator/","Explore the ItsDibbed creator identity")+'</p>'
  },
  fa: {
    title: "درباره علی خلیلی (Dibbed / ItsDibbed)",
    description: "درباره علی خلیلی با نام‌های Dibbed و ItsDibbed؛ توسعه‌دهنده بک‌اند پایتون، دانشجوی روان‌شناسی و سازنده انیمیشن طنز فارسی.",
    body: '<nav>'+href("/fa/","خانه")+' · '+href("/fa/creator/","هویت هنری ItsDibbed")+'</nav><h1>درباره علی خلیلی</h1><p>علی خلیلی با نام‌های عمومی Dibbed و ItsDibbed شناخته می‌شود. او در زمینه توسعه بک‌اند پایتون، ابزارهای توسعه‌دهندگان، سیستم‌های مبتنی بر هوش مصنوعی و اتوماسیون فعالیت می‌کند و دانشجوی روان‌شناسی است.</p><h2>مهندسی نرم‌افزار</h2><p>فعالیت‌های عمومی او شامل سیستم‌های بک‌اند، بازیابی اطلاعات چندمستاجری، ابزارهای تبدیل متن به گفتار، ابزارهای کنترل رایانه برای عامل‌های هوش مصنوعی و سامانه‌های رسانه‌ای تلگرام است. وضعیت و محدودیت هر پروژه در مخزن مربوط به آن مستند شده است.</p><h2>روان‌شناسی و پژوهش</h2><p>او در کنار تحصیل روان‌شناسی، تحلیل‌های اکتشافی و بازتولیدپذیر را با استفاده از مجموعه‌داده‌های عمومی تکالیف شناختی انجام می‌دهد. این پروژه‌ها ابزار پژوهشی هستند و کاربرد بالینی یا تشخیصی ندارند.</p><h2>فعالیت تولید محتوا</h2><p>او با نام ItsDibbed محتوای طنز و ویدئوهای کوتاه انیمیشنی فارسی تولید می‌کند.</p><h2>پروفایل‌های رسمی</h2><ul>'+identity.links.map(link=>'<li>'+href(link.url,link.label)+'</li>').join("")+'</ul><p>'+href("/fa/creator/","مشاهده هویت تولید محتوای ItsDibbed")+'</p>'
  }
};
const creatorCopy = {
  en: {
    title: "ItsDibbed | Persian Animated Comedy by Ali Khalili",
    description: "ItsDibbed is the creator identity of Ali Khalili (Dibbed), focused on Persian animated comedy and short-form video.",
    body: '<nav>'+href("/","Ali Khalili")+' · '+href("/about/","About the creator")+'</nav><h1>ItsDibbed</h1><p>ItsDibbed is the public creator identity of Ali Khalili, also known as Dibbed. This page connects the creator brand to its owner and official publishing channels.</p><h2>What I create</h2><p>Persian animated comedy and short-form storytelling for social platforms. The engineering portfolio and creator work belong to the same person but are presented in separate contexts.</p><h2>Official channels</h2><ul><li>'+href("https://www.youtube.com/@ItsDibbed","YouTube @ItsDibbed")+'</li><li>'+href("https://www.instagram.com/itsDibbed/","Instagram @ItsDibbed")+'</li><li>'+href("https://x.com/ItsDibbed","X @ItsDibbed")+'</li></ul><p>Creator: '+href("/about/","Ali Khalili (Dibbed)")+'</p>'
  },
  fa: {
    title: "ItsDibbed | انیمیشن طنز فارسی از علی خلیلی",
    description: "ItsDibbed هویت تولید محتوای علی خلیلی (Dibbed) است و بر انیمیشن طنز فارسی و ویدئوهای کوتاه تمرکز دارد.",
    body: '<nav>'+href("/fa/","علی خلیلی")+' · '+href("/fa/about/","درباره سازنده")+'</nav><h1>ItsDibbed</h1><p>ItsDibbed هویت عمومی تولید محتوای علی خلیلی است که با نام Dibbed نیز شناخته می‌شود. این صفحه ارتباط برند تولید محتوا با صاحب آن و کانال‌های رسمی انتشار را مشخص می‌کند.</p><h2>چه محتوایی تولید می‌کنم؟</h2><p>انیمیشن طنز فارسی و داستان‌گویی کوتاه برای شبکه‌های اجتماعی. فعالیت مهندسی نرم‌افزار و تولید محتوا متعلق به یک شخص هستند، اما در زمینه‌های جداگانه معرفی می‌شوند.</p><h2>کانال‌های رسمی</h2><ul><li>'+href("https://www.youtube.com/@ItsDibbed","یوتیوب ItsDibbed")+'</li><li>'+href("https://www.instagram.com/itsDibbed/","اینستاگرام ItsDibbed")+'</li><li>'+href("https://x.com/ItsDibbed","ایکس ItsDibbed")+'</li></ul><p>سازنده: '+href("/fa/about/","علی خلیلی (Dibbed)")+'</p>'
  }
};
for (const lang of ["en","fa"]) {
  const fa=lang==="fa";
  const aboutPath=fa?"/fa/about/":"/about/";
  const creatorPath=fa?"/fa/creator/":"/creator/";
  const about=aboutCopy[lang], creator=creatorCopy[lang];
  await writeStandalone({path:aboutPath,lang,title:about.title,description:about.description,body:about.body,alternate:{en:"/about/",fa:"/fa/about/"},entity:person,schemaType:"AboutPage"});
  await writeStandalone({path:creatorPath,lang,title:creator.title,description:creator.description,body:creator.body,alternate:{en:"/creator/",fa:"/fa/creator/"},entity:person,schemaType:"WebPage"});
}
for(const p of featured){
  const slug=p.caseSlug;
  const body=lang=>'<h1>'+esc(p.name)+'</h1><p>'+esc(p.summary[lang])+'</p><p>'+esc(p.note?.[lang]??"")+'</p><p>'+href(repo(p),"GitHub")+' · '+href(p.primary?.url??repo(p),p.primary?.[lang]??"Source")+' · '+href(lang==="fa"?"/fa/":"/",lang==="fa"?"بازگشت":"Portfolio")+'</p>';
  const image="og-"+slug+".png";
  const alternate={en:"/case-studies/"+slug+"/",fa:"/fa/case-studies/"+slug+"/"};
  for(const lang of ["en","fa"])await page({path:alternate[lang],lang,title:p.name+" | "+(lang==="fa"?"مطالعه موردی":"Engineering Case Study")+" | Ali Khalili",description:p.summary[lang],body:body(lang),image,alternate,entity:{"@type":"SoftwareSourceCode",name:p.name,codeRepository:repo(p),description:p.summary[lang],...(p.version?{version:p.version}:{})}});
}
// Static standalone research pages are intentionally plain, evidence-first documents.
for(const p of registry.projects.filter(p=>p.finding)){
  for(const lang of ["en","fa"]){
    const fa=lang==="fa";
    const path=(fa?"/fa":"")+"/research/"+p.repo+"/";
    const title=p.name+" | Ali Khalili";
    const img=p.repo==="rt-retest-transfer-research"?'<figure><img src="/showcase/rt-trim-grid.png" alt="Reaction-time trimming sensitivity analysis" style="max-width:100%"><figcaption>'+esc(fa?"نمودار گزارش تحلیل حساسیت":"Source-linked sensitivity figure")+'</figcaption></figure>':"";
    const detail=p.repo==="rt-retest-transfer-research"?(fa?"تحلیل زوجی استروپ و فلنکر؛ حذف ۱۰٪ از هر انتهای توزیع در هر شرایط، مقایسه توافق ICC(A,1).":"Paired Stroop and Flanker analyses compare 10% trimming at each tail against ordinary means using ICC(A,1)."):(fa?"تحلیل ثانویه دو مجموعه داده عمومی تکلیف توقف پاسخ، با شرط‌گذاری بر بافت تکلیف و فراوانی پاسخ‌های کند.":"Secondary analysis of two public stop-signal task datasets, conditioning adjacency on task context and slow-response frequency.");
    const body='<nav>'+href(fa?"/fa/":"/","Ali Khalili")+' · '+href(repo(p),"GitHub")+' · '+href((fa?"":"/fa")+"/research/"+p.repo+"/",fa?"English":"فارسی")+'</nav><h1>'+esc(p.name)+'</h1><p>'+esc(p.summary[lang])+'</p><h2>'+esc(fa?"روش":"Method")+'</h2><p>'+esc(detail)+'</p><h2>'+esc(fa?"یافته":"Finding")+'</h2><p>'+esc(p.finding[lang])+'</p>'+img+'<p>'+esc(fa?"پژوهش اکتشافی، داوری‌نشده و غیرتشخیصی.":"Exploratory, not peer-reviewed or validated for clinical diagnosis.")+'</p><p>'+href(repo(p),fa?"روش و نتایج کامل":"Full methods and results")+(p.demo?' · '+href(p.demo.url,p.demo[lang]):'')+(p.repo==="adhd-rt-clustering-public"?' · '+href("https://github.com/dibbed/adhd-rt-clustering-code",fa?"نرم‌افزار پژوهشی":"Research software"):'')+'</p>';
    await writeStandalone({path,lang,title,description:p.summary[lang],body,image:"og-"+p.repo+".png",alternate:{en:"/research/"+p.repo+"/",fa:"/fa/research/"+p.repo+"/"},entity:{"@type":"CreativeWork",name:p.name,url:repo(p),description:p.finding[lang],author:person}});
  }
}
for(const c of registry.commercialCases){
  for(const lang of ["en","fa"]){
    const fa=lang==="fa";
    const path=(fa?"/fa":"")+"/commercial/"+c.slug+"/";
    const alt=(fa?"":"/fa")+"/commercial/"+c.slug+"/";
    const sections=[["problem","Problem","مسئله"],["role","My responsibility","مسئولیت من"],["approach","Approach","روش اجرا"],["outcome","Outcome and limits","نتیجه و محدودیت"]];
    const body='<nav>'+href(fa?"/fa/#experience":"/#experience",fa?"نمونه‌کارها":"Portfolio")+' · '+href(alt,fa?"English":"فارسی")+'</nav><h1>'+esc(c.title[lang])+'</h1><p>'+esc(fa?"نمونه کار مستقل یا مشتری، بدون انتشار هویت مشتری یا سورس خصوصی. شرح مسئولیت‌ها بر اساس تجربه توسعه‌دهنده است، نه ممیزی مستقل مشتری.":"Anonymized independent/client engineering example. Responsibilities are self-reported, not independently audited client outcomes; private source is not published.")+'</p>'+sections.map(([key,en,per])=>'<h2>'+esc(fa?per:en)+'</h2><p>'+esc(c[key][lang])+'</p>').join("")+'<p>'+esc(c.tech.join(" · "))+'</p><p>'+href((fa?"/fa/":"/")+"#for-teams",fa?"گفتگو درباره همکاری":"Discuss a similar project")+'</p>';
    await writeStandalone({path,lang,title:c.title[lang]+" | Ali Khalili",description:c.cv[lang],body,image:"og-"+c.slug+".png",alternate:{en:"/commercial/"+c.slug+"/",fa:"/fa/commercial/"+c.slug+"/"},entity:{"@type":"CreativeWork",name:c.title[lang],description:c.cv[lang],author:person}});
  }
}
const guideSlugs=registry.projects.map(p=>p.repo==="TTSKit-multi-engine-tts"?"ttskit":p.repo);
const faGuide='<nav>'+href("/fa/","علی خلیلی")+' · '+href("/guides/","English guides")+'</nav><h1>راهنمای پروژه‌ها</h1><p>خلاصه فارسی و پیوند مستندات اصلی هر پروژه. راهنماهای فنی کامل فعلاً به انگلیسی هستند.</p><ul>'+registry.projects.map((p,i)=>'<li>'+href("/guides/"+guideSlugs[i]+"/",p.name)+' · '+esc(p.summary.fa)+'</li>').join("")+'</ul>';
await writeStandalone({path:"/fa/guides/",lang:"fa",title:"راهنمای پروژه‌ها | علی خلیلی",description:"معرفی فارسی پروژه‌های پایتون، هوش مصنوعی، اتوماسیون و پژوهش به همراه راهنماهای نصب و مستندات اصلی.",body:faGuide});
const faTry=await readFile(join(root,"scripts/try-fa-body.html"),"utf8");
await writeStandalone({path:"/fa/try/",lang:"fa",title:"آزمایشگاه پروژه‌ها | علی خلیلی",description:"نمونه واقعی گفتار آفلاین، داده مرجع بازیابی، ضبط گردش‌کار ComputerPilot و تصاویر پروژه‌ها.",body:faTry,alternate:{en:"/try/",fa:"/fa/try/"},script:'<script defer src="/try/app.js"></script>'});
routes.push("/try/","/guides/",...guideSlugs.map(s=>"/guides/"+s+"/"));
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...new Set(routes)].map(p=>'  <url><loc>'+origin+p+'</loc></url>').join("\n")+'\n</urlset>\n';
await writeFile(join(dist,"sitemap.xml"),sitemap,"utf8");
console.log("Generated "+routes.length+" public routes in sitemap, including five bilingual case studies, research pages and locale entrypoints.");

// Identity checked after publication to avoid measuring stale Pages content.
await writeFile(join(dist,"build-info.json"),JSON.stringify({commit:process.env.GITHUB_SHA??"local"},null,2)+"\n","utf8");
