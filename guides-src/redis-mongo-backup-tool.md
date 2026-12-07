# Redis & Mongo Backup Tool

Binary-safe Redis backups and staged MongoDB archives.

## Start with this

CLI help succeeded in a clean environment. Use a disposable destination; restore is not transactional.

[Authoritative setup and limitations](https://github.com/dibbed/redis-mongo-backup-tool/blob/main/docs/START_HERE.md) · [Repository](https://github.com/dibbed/redis-mongo-backup-tool) · [Report actual setup friction](https://github.com/dibbed/redis-mongo-backup-tool/issues/new/choose)

## Safe smoke check

After following the repository installation steps, run from its checkout:

```sh
python main.py --help
```

This only verifies CLI startup, not external service behavior.

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
