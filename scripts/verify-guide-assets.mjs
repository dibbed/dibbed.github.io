import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
const base = "dist";
const read = (file) => readFile(join(base, file));
const parse = async (file) => JSON.parse(await read(file));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const cases = await parse("try/examples.json");
const provenance = await parse("try/provenance.json");
assert.equal(cases.length, 6);
assert.equal(new Set(cases.map(item => item.id)).size, 6);
for (const language of ["en", "fa"]) {
  const rows = cases.filter(item => item.language === language);
  assert.equal(rows.length, 3);
  for (const row of rows) {
    assert.ok(row.id.startsWith("dev_") && row.question && row.answer);
    assert.ok(Array.isArray(row.sources) && row.sources.length > 0);
    for (const source of row.sources) assert.ok(source.passage_id && source.title && source.content);
  }
}
assert.equal(hash(await read("try/examples.json")), provenance.corpus.sample_sha256);
assert.equal(hash(await read("try/persian-offline-demo.mp3")), provenance.audio.new_sample_sha256);
assert.equal(hash(await read("try/persian-piper-original.mp3")), provenance.audio.original_sample_sha256);
const gallery = (await read("try/index.html")).toString();
assert.ok(gallery.includes("not live retrieval") && gallery.includes("pre-generated"));
const slugs = ["computerpilot-mcp","ttskit","tenant-rag","telegram-voice-streamer","psychology-atlas","smart-periodic-table-fullstack","cli-orchestrator","nginx-ssl-auto","redis-mongo-backup-tool","jobvision-auto-apply","iranconcert_scanner","rahvane","rt-retest-transfer-research","adhd-rt-clustering-public","adhd-rt-clustering-code"];
const index = await parse("guides/search/search_index.json");
for (const slug of slugs) {
  assert.ok((await read(`guides/${slug}/index.html`)).length > 1000);
  assert.ok(index.docs.some(doc => doc.location.startsWith(slug + "/")), slug);
}
console.log("Verified 15 guide routes, search index, six labelled examples and both audio hashes.");
