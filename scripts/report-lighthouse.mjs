import fs from "node:fs";
for (const name of fs.readdirSync("quality-reports").filter(n=>n.startsWith("lighthouse-")&&n.endsWith(".json"))) {
  const r=JSON.parse(fs.readFileSync("quality-reports/"+name,"utf8"));
  if(r.runtimeError)throw Error(JSON.stringify(r.runtimeError));
  const scores=Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,v.score]));
  const metrics=Object.fromEntries(["first-contentful-paint","largest-contentful-paint","speed-index","cumulative-layout-shift","total-blocking-time"].map(k=>[k,r.audits[k]?.numericValue]));
  console.log("LIGHTHOUSE_RESULT "+name+" "+JSON.stringify({scores,metrics}));
  const details=Object.values(r.audits).filter(a=>a.score!==null&&a.score<1&&a.scoreDisplayMode!=="informative"&&a.scoreDisplayMode!=="manual").map(a=>({id:a.id,score:a.score,display:a.displayValue,items:(Array.isArray(a.details?.items) ? a.details.items.slice(0,3).map(i=>({node:i.node,source:i.source,url:i.url,wastedMs:i.wastedMs})) : [])}));
  console.log("LIGHTHOUSE_DETAIL "+name+" "+JSON.stringify(details));
}
