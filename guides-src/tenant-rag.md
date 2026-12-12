# TenantRAG

Tenant-scoped English/Persian retrieval backed by PostgreSQL 17 forced Row-Level Security (RLS), FastAPI edge controls, and partitioned vector/cache isolation.

## Start with this

Follow the tested bilingual onboarding guides ([EN](https://github.com/dibbed/tenant-rag/blob/main/docs/ONBOARDING.md) | [FA](https://github.com/dibbed/tenant-rag/blob/main/docs/ONBOARDING.fa.md)) or run the self-contained two-tenant end-to-end walkthrough (`python examples/two_tenant_demo.py --mode offline`, with optional `--database-url` for live PostgreSQL 17 RLS). The public explorer shows reference evidence, not live API or model output.

[End-to-End Onboarding](https://github.com/dibbed/tenant-rag/blob/main/docs/ONBOARDING.md) · [Quick Start](https://github.com/dibbed/tenant-rag/blob/main/docs/QUICK_START.md) · [Repository](https://github.com/dibbed/tenant-rag) · [Report setup friction](https://github.com/dibbed/tenant-rag/issues/new/choose)

## Release update (11 December 2026)

The documented stable package is **1.0.0**. [2.0.0b2](https://github.com/dibbed/tenant-rag/releases/tag/v2.0.0b2) is a security and compatibility beta for isolated local evaluation, not a production recommendation. Audited dependency families were remediated and Chroma was excluded. Use one worker and one dataset owner, synthetic data and default FAISS; no multi-host writers. Migration, concurrency, quality and soak gates remain pending. Read the [pinned support matrix](https://github.com/dibbed/tenant-rag/blob/2aa94315e259be708c853b9f8a0fb309c65462de/docs/releases/phase7/SUPPORT_MATRIX.md). Earlier evaluation results below describe their original version, not the beta.

## Architecture, decisions, and comparison

- [Case study: Tenant partitioning + PostgreSQL RLS vs metadata filtering](https://github.com/dibbed/tenant-rag/blob/main/docs/architecture/tenant-partitioning-rls-case-study.md)
- [Architecture Decision Records (`docs/adr/`)](https://github.com/dibbed/tenant-rag/blob/main/docs/adr/README.md)
- [Bounded architectural comparison (`docs/COMPARISON.md`)](https://github.com/dibbed/tenant-rag/blob/main/docs/COMPARISON.md)

## Offline evaluation and performance

In the configured source checkout, run `python scripts/verification/run_rag_eval.py`. The [versioned corpus](https://github.com/dibbed/tenant-rag/tree/main/evals/bilingual_corpus_v1) contains synthetic documents and 160 labelled queries. [Evaluation methodology and metrics](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/rag-evaluation-report.md). [Browse reference examples](https://dibbed.github.io/try/#retrieval). This does not execute the server in your browser.

The [merged Phase 4.3 changes](https://github.com/dibbed/tenant-rag/pull/12) add lazy imports, bounded tenant caches (`<= 64` resident stores), indexed semantic-cache lookups, and an offline benchmark suite. See the [performance report](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/performance-report.md) for measured conditions and limitations; these are not production throughput or comparative framework benchmarks.

## Packaging, release status, and scope

[PyPI 1.0.0](https://pypi.org/project/tenant-rag/1.0.0/) is published. Install with `pip install tenant-rag==1.0.0`; use the [GitHub release](https://github.com/dibbed/tenant-rag/releases/tag/v1.0.0) for matching artifacts and SHA-256 checksums. The source checkout is still needed for the documented Alembic deployment workflow.

The [Phase 4.4](https://github.com/dibbed/tenant-rag/pull/13) and [Phase 4.5](https://github.com/dibbed/tenant-rag/pull/14) updates align Python `3.11.5–3.12`, lockfile parity (`uv.lock`), un-omitted coverage metrics, critical-path mutation testing (`34/35`), CycloneDX SBOM generation, and OIDC publishing (`publish.yml`), documented in the [quality report](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/quality-and-packaging-report.md) and [final readiness report](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/final-report.md). Consult [publishing status](https://github.com/dibbed/tenant-rag/blob/main/docs/PUBLISHING.md) and [known limitations](https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/final-report.md#5-remaining-risks-honest-limitations--external-blockers) before reuse; PyPI upload and independent external human review status are disclosed explicitly.
