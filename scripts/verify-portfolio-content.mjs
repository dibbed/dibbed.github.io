import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
const read=p=>readFile(p);
const json=async p=>JSON.parse(await read(p));
const hash=b=>createHash("sha256").update(b).digest("hex");
const content=await json("src/data/portfolio-content.json");
const names=content.projects.map(p=>p.name);
assert.equal(new Set(names).size,names.length);
assert.equal(new Set(content.projects.map(p=>p.repo)).size,names.length);
const featured=content.projects.filter(p=>p.featured);
assert.deepEqual(featured.map(p=>p.featured),[1,2,3,4,5]);
assert.equal(new Set(featured.map(p=>p.caseSlug)).size,featured.length);
assert.equal(content.projects.find(p=>p.repo==="rahvane").status,"paused");
assert.equal(content.projects.find(p=>p.repo==="tenant-rag").beta,"2.0.0b1");
assert.ok(content.projects.find(p=>p.repo==="tenant-rag").note.en.includes("unresolved advisories"));
for(const p of content.projects){
  assert.ok(p.summary.en&&p.summary.fa&&p.status);
  const slug=p.repo==="TTSKit-multi-engine-tts"?"ttskit":p.repo;
  assert.ok((await stat("guides-src/"+slug+".md")).isFile());
}
const manifest=await json("public/resume-manifest.json");
assert.equal(hash((await read("src/data/portfolio-content.json")).toString("utf8").replace(/\r\n/g,"\n")),manifest.source_sha256);
for(const cv of content.resumes){
  assert.ok(cv.projects.every(name=>names.includes(name)&&name!=="Rahvane"));
  const bytes=await read("public/"+cv.file);
  assert.equal(bytes.subarray(0,5).toString(),"%PDF-");
  assert.equal(hash(bytes),manifest.files[cv.file]);
  const txt=cv.file.replace(/\.pdf$/,".txt");
  assert.equal(hash(await read("public/"+txt)),manifest.files[txt]);
  assert.equal(hash(await read("dist/"+txt)),manifest.files[txt]);
}
const media=await json("public/showcase/provenance.json");
for(const asset of media){
  const bytes=await read("public/showcase/"+asset.name);
  assert.equal(hash(bytes),asset.sha256);
  assert.equal(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),asset.sha);
  assert.match(asset.commit,/^[a-f0-9]{40}$/);
}
const expected=(await read("public/sitemap.xml")).toString().match(/<loc>(.*?)<\/loc>/g).sort();
const actual=(await read("dist/sitemap.xml")).toString().match(/<loc>(.*?)<\/loc>/g).sort();
assert.deepEqual(actual,expected);
for(const loc of actual){
  const url=loc.slice(5,-6);
  const p=new URL(url).pathname;
  const file=join("dist",p.slice(1),"index.html");
  const html=(await read(file)).toString();
  assert.ok(html.length>500,file);
  if(p.startsWith("/fa/"))assert.ok(html.includes('lang="fa"'),file);
  if(p.includes("/case-studies/"))assert.ok(html.includes(url)&&html.includes('rel="alternate"'),file);
}
for(const cv of content.resumes)assert.equal(hash(await read("dist/"+cv.file)),manifest.files[cv.file]);
const entry=(await read("dist/index.html")).toString();
assert.ok(entry.includes("Work with me")&&entry.includes("Featured projects")&&entry.includes("resume.pdf"));
assert.ok(entry.includes('hreflang="fa"'));
console.log("Verified "+names.length+" curated projects, five case studies, four CV hashes, "+media.length+" media assets, and "+actual.length+" published sitemap routes.");
