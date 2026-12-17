# Boost-X 1216 — quote posts entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/adzinsyariif/boost-x-1216-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/adzinsyariif/boost-x-1216-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

This repository holds one entry for the make.fun Boost-X round ending
18 December 2026 at 03:00 WIB. Four quote posts went up on X from
@adzinsyariif, each answering a different recent post from the make.fun
account, and each answered post was liked from the same account.
`POSTS.json` lists the four post addresses; nothing else here is scored.

Points come from engagement on those posts: a repost or a quote is worth
two, a like is worth one, and total views only settle an exact tie. The
top fifty entries split the pool.

## Running it

Node 22 is the only requirement. `main.ts` copies `POSTS.json` from the
folder named by `MAKEFUN_BOT_DIR` into the folder named by
`MAKEFUN_OUTPUT_DIR`, creating that folder when it does not exist yet:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Success is silent with exit code 0, and `out/POSTS.json` is identical to
the copy in this repository. If the copy cannot be made, the program says
why on stderr and exits with code 1.
