# hamic-anchor-audit examples

Worked examples for hamic-anchor-audit: each one shows a small input with a anchor audit problem and the exact report it produces.

## Example 1

```
$ hamic-anchor-audit sample1.txt
hamic-anchor-audit: document 1: fix (anchor audit)
```

Exit status: 1.

## Example 2

```
$ hamic-anchor-audit sample2.txt
hamic-anchor-audit: document 2: ok (anchor audit)
```

Exit status: 0.

## Example 3

```
$ hamic-anchor-audit sample3.txt
hamic-anchor-audit: document 3: warn (anchor audit)
```

Exit status: 1.

