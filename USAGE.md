# Using hamic-anchor-audit

This usage guide shows how to run hamic-anchor-audit on YAML documents, from a one-off anchor audit check to a step in a CI job.

```sh
npx hamic-anchor-audit sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
