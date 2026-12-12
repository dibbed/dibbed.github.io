import fs from "node:fs";
import path from "node:path";
const walk = root => fs.readdirSync(root,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(root,e.name)):[path.join(root,e.name)]);
const candidates=["src/App.tsx",...walk("src/test").filter(p=>/\.(ts|tsx)$/.test(p)),"vite.config.ts","vitest.config.ts"];
for(const file of candidates){
  const before=fs.readFileSync(file,"utf8");
  const after=before.replace(/\s+future=\{\{\s*v7_startTransition:\s*true,\s*v7_relativeSplatPath:\s*true\s*\}\}/g,"").replaceAll('"@vitejs/plugin-react-swc"','"@vitejs/plugin-react"');
  if(before!==after){
    fs.writeFileSync(file,after);
    console.log("SOURCE_CHANGE "+JSON.stringify([file,after]));
  }
}
const usesZod=walk("src").filter(p=>/\.(ts|tsx|js|jsx)$/.test(p)).some(p=>/["']zod(?:\/[^"']*)?["']/.test(fs.readFileSync(p,"utf8")));
const pkg=JSON.parse(fs.readFileSync("package.json","utf8"));
const locked=JSON.parse(fs.readFileSync("package-lock.json","utf8"));
// Preserve all unchanged direct dependency versions while re-resolving peer edges.
for(const group of ["dependencies","devDependencies"])for(const name of Object.keys(pkg[group])){const v=locked.packages["node_modules/"+name]?.version;if(v)pkg[group][name]=v;}
delete pkg.devDependencies["@vitejs/plugin-react-swc"];
pkg.devDependencies["@vitejs/plugin-react"]="6.3.1";
pkg.devDependencies.vite="8.4.2";
pkg.devDependencies.vitest="5.1.2";
pkg.dependencies["react-router-dom"]="7.18.7";
if(usesZod)pkg.dependencies.zod="4.6.7";
else delete pkg.dependencies.zod;
fs.writeFileSync("package.json",JSON.stringify(pkg,null,4)+"\n");
console.log("ZOD_SOURCE_IMPORTS "+usesZod);
