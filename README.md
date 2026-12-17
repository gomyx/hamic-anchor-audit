# hamic-anchor-audit

Small TypeScript command for anchor audit across YAML documents, written so the output can be committed and diffed.

hamic-anchor-audit - anchor audit for YAML documents, in TypeScript


## Documentation

- [Usage guide](./USAGE.md): commands, flags and exit codes
- [Design notes](./DESIGN.md): scope and the decisions behind the output format
- [FAQ](./FAQ.md): common questions about anchor audit
- [Changelog](./CHANGELOG.md): what changed in each release
- [Examples](./EXAMPLES.md): sample inputs and the reports they produce
- [Releases](https://github.com/gomyx/hamic-anchor-audit/releases) and [wiki](https://github.com/gomyx/hamic-anchor-audit/wiki)

## Motivation

Background. Anchors and aliases can expand exponentially (the billion laughs pattern). On top of that, tabs are not allowed for indentation, only spaces.

## Running it

```sh
npx hamic-anchor-audit sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop.
- A document can hold several streams separated by ---.
- YAML 1.1 and 1.2 disagree on octal literals and boolean spellings.

## Getting it

```sh
npm install github:gomyx/hamic-anchor-audit
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing document get fixed first.

## Notes on YAML documents

Anchors and aliases can expand exponentially (the billion laughs pattern). Tabs are not allowed for indentation, only spaces. Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. A document can hold several streams separated by ---. YAML 1.1 and 1.2 disagree on octal literals and boolean spellings. The Norway problem: unquoted NO, off and y become booleans under YAML 1.1.

## Sample output

```
hamic-anchor-audit [note] document #1: anchors and aliases can expand exponentially (the billion la
hamic-anchor-audit [pass] document #2: tabs are not allowed for indentation, only spaces
hamic-anchor-audit [pass] document #3: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
hamic-anchor-audit [repair] document #4: a document can hold several streams separated by ---
hamic-anchor-audit [repair] document #5: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
hamic-anchor-audit [note] document #6: the Norway problem: unquoted NO, off and y become booleans u
hamic-anchor-audit [note] document #7: anchors and aliases can expand exponentially (the billion la
hamic-anchor-audit [repair] document #8: tabs are not allowed for indentation, only spaces
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Output is ordered and reproducible. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.
