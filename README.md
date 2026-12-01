[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/0x697/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/0x697/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

# Boost make.fun's newest posts on X — boost-x-daily-20261201-0600

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600).

- **Play code:** `makefun-panorama-flannel-branch`
- **Prize:** $100 shared by the top 50 entries
- **Deadline:** 2 Dec 2026, 13:00 WIB (06:00 UTC)
- **Posts:** up to 4 quote/reply posts from @biskwip on X, each quoting or directly replying to a different post from @makefunai at or above the floor post https://x.com/makefunai/status/2127044154693984262

## How the entry works

`POSTS.json` at the repository root lists the entry's X post addresses (up to 4).
`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`,
validates every address matches `https://x.com/<handle>/status/<id>`, prints
the list, and copies it to the output directory. The posts themselves are the
entry: the house reads their reposts, quotes and likes through FxTwitter, and
the score is 2 points per repost, 2 per quote and 1 per like, summed over all
posts.

The post URLs are filled into `POSTS.json` after they are posted on X; until
then it holds an empty placeholder list.

## Posts

- Quote 1: https://x.com/biskwip/status/2127715520061272191 — @biskwip quote of the Kolbo.AI pool post https://x.com/makefunai/status/2127044154693984262, posted 1 Dec 2026 17:44 WIB, inside the entry window.
