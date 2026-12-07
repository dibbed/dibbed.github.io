# TenantRAG

Tenant-scoped English/Persian retrieval.

## Start with this

Use the source setup and deterministic evaluation corpus. The public explorer shows reference evidence, not live API or model output.

[Authoritative setup and limitations](https://github.com/dibbed/tenant-rag/blob/main/docs/QUICK_START.md) · [Repository](https://github.com/dibbed/tenant-rag) · [Report actual setup friction](https://github.com/dibbed/tenant-rag/issues/new/choose)

## Offline evaluation

In the configured source checkout, run `python scripts/verification/run_rag_eval.py`. The [versioned corpus](https://github.com/dibbed/tenant-rag/tree/main/evals/bilingual_corpus_v1) contains synthetic documents and 160 labelled queries. [Evaluation methodology and metrics](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/rag-evaluation-report.md). [Browse reference examples](https://dibbed.github.io/try/#retrieval). This does not execute the server in your browser.

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.

## Phase 4.3 performance work

The [merged Phase 4.3 changes](https://github.com/dibbed/tenant-rag/pull/12) add lazy imports, bounded tenant caches, indexed semantic-cache lookups and an offline benchmark suite. See the [performance report](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/performance-report.md) for measured conditions and limitations; these are not production throughput or independent comparative results.
