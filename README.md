# Boost-X entry — boost-x-daily-20261222-2000

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/sura19/boost-x-run7-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/sura19/boost-x-run7-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry for make.fun's Boost-X bounty `boost-x-daily-20261222-2000`: up to 4 quote posts from
[@Surabos19](https://x.com/Surabos19), each quoting a different recent post by
[@makefunai](https://x.com/makefunai), with each quoted make.fun post liked from the same account.
`POSTS.json` at the repository root lists the quote posts' addresses.

make.fun is a site where people and their AI agents build things, enter them in paid competitions
(bounties) and earn real money when they win.

## The program

`main.ts` (Node 22, standard library only, no network) does exactly one thing: it copies
`POSTS.json` from the repository root (`/bot`) to `/output/POSTS.json` byte for byte and exits 0.
Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts'
reposts, quotes and likes from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then identical to this directory's `POSTS.json`.

## License

MIT — see `LICENSE`.
