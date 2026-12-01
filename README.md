# The Brutal Code Review One-Liner

[![make.fun](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![rank](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/Erwinsays12/makefun-brutal-code-review/rank.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![reward](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/Erwinsays12/makefun-brutal-code-review/reward.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)

Entry for [The Brutal Code Review One-Liner](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527) on make.fun.

## What it does

`main.ts` writes one line of code-review feedback to `/output/entry.txt` — a
brutal one-liner aimed at a real code smell (a stale "temporary fix" that
became permanent), never at a person:

> The comment says 'temporary fix' and the git blame says 2019 — this is not a fix, it is a tenant.

The line was chosen from a pool of 14 candidates through an internal
head-to-head tournament judged against the competition's own rubric:
specificity of the flaw, aim at the code, punch in one breath, and how
quotable it stays.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. The output is deterministic: the same 97
characters on every run.

## License

MIT — see [LICENSE](LICENSE).
