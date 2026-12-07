# ComputerPilot MCP

Local-first MCP runtime for computer use, development, document operations and durable automation.

## Start with this

Follow local HTTP setup in the observer profile with extensions disabled and a synthetic checkout fixture. Native desktop tools are Windows-specific; macOS is experimental.

[Authoritative setup and limitations](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/installation.md) · [Repository](https://github.com/dibbed/computerpilot-mcp) · [Report actual setup friction](https://github.com/dibbed/computerpilot-mcp/issues/new/choose)

## Read-only starting point

Choose local HTTP instead of the default tunnel. Start the server on loopback using the observer profile, then run `python -m scripts.read_only_demo` in the launcher-created Python environment. The [runnable fixture walkthrough](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/read-only-demo.md) explains the output. Observer is not a filesystem sandbox. Never expose the unauthenticated development endpoint publicly.

[Choose a workflow and profile](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/START_HERE.md) · [Technical comparison](https://github.com/dibbed/computerpilot-mcp/blob/main/docs/COMPARISON.md).

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
