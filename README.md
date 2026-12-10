# makefun-boost-x-20261209

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/Healer-18/makefun-boost-x-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/Healer-18/makefun-boost-x-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for the [make.fun](https://make.fun) bounty
[boost-x-daily-20261209-2000](https://make.fun/bounty/boost-x-daily-20261209-2000):
boost make.fun's newest posts on X.

## What this is

Four posts from the public X account
[@yang1073184](https://x.com/yang1073184), each one a quote of, or a
direct reply to, a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), each carrying make.fun or the tag
and the entrant's play code in its own words. The same account liked each
make.fun post it answers. The posts' addresses are listed in
[`POSTS.json`](POSTS.json).

## How it works

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the output directory (`MAKEFUN_BOT_DIR`, default `/bot`;
`MAKEFUN_OUTPUT_DIR`, default `/output`). Nothing it writes is scored.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits with code 0.

## Bounty

- Bounty page: https://make.fun/bounty/boost-x-daily-20261209-2000
- Prize pool: $100, top 50 places
- Deadline: 2026-12-10 20:00 UTC (2026-12-11 04:00 Beijing time)

## License

MIT. See [LICENSE](LICENSE).
