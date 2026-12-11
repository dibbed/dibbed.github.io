# ComputerPilot MCP

Local-first MCP runtime for computer use, development, document operations and durable automation.

## Start with this

Follow local HTTP setup in the observer profile with extensions disabled and a synthetic checkout fixture. Native desktop tools are Windows-specific; macOS is experimental.

[Authoritative setup and limitations](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/installation.md) · [Repository](https://github.com/dibbed/computerpilot-mcp) · [Report actual setup friction](https://github.com/dibbed/computerpilot-mcp/issues/new/choose)

## Read-only starting point

Choose local HTTP instead of the default tunnel. Start the server on loopback using the observer profile, then run `python -m scripts.read_only_demo` in the launcher-created Python environment. The [runnable fixture walkthrough](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/read-only-demo.md) explains the output. Observer is not a filesystem sandbox. Never expose the unauthenticated development endpoint publicly.

[Choose a workflow and profile](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/START_HERE.md) · [Technical comparison](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/COMPARISON.md).

## Released build and real demos

[Version 0.11.0](https://github.com/dibbed/computerpilot-mcp/releases/tag/v0.11.0) is available on GitHub (8 December 2026). See the [recorded browser walkthrough and reproducible demos](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/product-demo.md), [MCPB installation validation](https://github.com/dibbed/computerpilot-mcp/actions/workflows/mcpb-validation.yml), and [Glama directory listing](https://glama.ai/mcp/servers/dibbed/computerpilot-mcp). These are not a hosted computer-control service.

## Python package candidate

A Python 3.11+ wheel and source distribution are under release validation. Clean Windows and Ubuntu WSL2 installations of the same wheel verified the installed stdio observer/full catalogues, synthetic file read and a real idempotent durable job. Trusted Publishing is configured, but the first PyPI upload is pending. [Candidate installation scope](https://github.com/dibbed/computerpilot-mcp/blob/ae32dd6f1154071c8268b748fdb194f79ca5920b/docs/PYPI.md) · [Raw Windows acceptance](https://github.com/dibbed/computerpilot-mcp/blob/1d7e6996129d2943bdc6cb87a3852eef81ba1d19/docs/security/evidence/2026-12-07/pypi-wheel-windows.json) · [Raw Linux acceptance](https://github.com/dibbed/computerpilot-mcp/blob/ae32dd6f1154071c8268b748fdb194f79ca5920b/docs/security/evidence/2026-12-07/pypi-wheel-linux-wsl2.json).

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
