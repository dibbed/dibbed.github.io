# Nginx SSL Auto

Nginx configuration and TLS CLI.

## Start with this

The module help command succeeded in a clean environment. Review the rollback limitations; do not test against a real server.

[Authoritative setup and limitations](https://github.com/dibbed/nginx-ssl-auto/blob/main/docs/START_HERE.md) · [Repository](https://github.com/dibbed/nginx-ssl-auto) · [Report actual setup friction](https://github.com/dibbed/nginx-ssl-auto/issues/new/choose)

## Safe smoke check

After following the repository installation steps, run from its checkout:

```sh
python -m nginx_ssl_auto.cli --help
```

This only verifies CLI startup, not external service behavior.

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
