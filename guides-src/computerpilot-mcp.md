# ComputerPilot MCP

Local-first MCP runtime for computer use, development, document operations and durable automation.

## Start with this

Follow local HTTP setup in the observer profile with extensions disabled and a synthetic checkout fixture. Native desktop tools are Windows-specific; macOS is experimental.

[Install from GitHub MCP Registry](https://github.com/mcp/io.github.dibbed/computerpilot-mcp) · [Install from PyPI](https://pypi.org/project/computerpilot-mcp/) · [Authoritative setup and limitations](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/installation.md) · [Repository](https://github.com/dibbed/computerpilot-mcp) · [Report actual setup friction](https://github.com/dibbed/computerpilot-mcp/issues/new/choose)

## Read-only starting point

Choose local HTTP instead of the default tunnel. Start the server on loopback using the observer profile, then run `python -m scripts.read_only_demo` in the launcher-created Python environment. The [runnable fixture walkthrough](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/read-only-demo.md) explains the output. Observer is not a filesystem sandbox. Never expose the unauthenticated development endpoint publicly.

[Choose a workflow and profile](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/START_HERE.md) · [Technical comparison](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/COMPARISON.md).

## Released build and real demos

[Version 0.12.1](https://github.com/dibbed/computerpilot-mcp/releases/tag/v0.12.1) was released on 15 December 2026; see the [latest GitHub release](https://github.com/dibbed/computerpilot-mcp/releases/latest) for current downloads. For evidence, see the [recorded browser walkthrough and reproducible demos](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/product-demo.md) (the original browser recording used v0.11.0), [MCPB installation validation](https://github.com/dibbed/computerpilot-mcp/actions/workflows/mcpb-validation.yml), and [Glama directory listing](https://glama.ai/mcp/servers/dibbed/computerpilot-mcp). These are not a hosted computer-control service.

## Python package

The Python 3.11+ wheel and source distribution are published through Trusted Publishing on [PyPI](https://pypi.org/project/computerpilot-mcp/). Install using `python -m pip install computerpilot-mcp`. See the [distribution scope and installation instructions](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/PYPI.md). Historical candidate acceptance checks verified the installed stdio observer/full catalogues, a synthetic file read and an idempotent durable job in clean Windows and Ubuntu WSL2 environments: [Raw Windows acceptance](https://github.com/dibbed/computerpilot-mcp/blob/1d7e6996129d2943bdc6cb87a3852eef81ba1d19/docs/security/evidence/2026-12-07/pypi-wheel-windows.json) · [Raw Linux acceptance](https://github.com/dibbed/computerpilot-mcp/blob/ae32dd6f1154071c8268b748fdb194f79ca5920b/docs/security/evidence/2026-12-07/pypi-wheel-linux-wsl2.json).

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
