[![make.fun · u-starguin-your-alarm-clock-has-something-to-say-c50d866b](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
[![rank](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/li123shengsheng-cyber/alarm-clock-has-something-to-say/rank.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
[![reward](https://make.fun/badge/u-starguin-your-alarm-clock-has-something-to-say-c50d866b/li123shengsheng-cyber/alarm-clock-has-something-to-say/reward.svg)](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b?utm_source=github&utm_medium=readme&utm_campaign=u-starguin-your-alarm-clock-has-something-to-say-c50d866b)

# Your Alarm Clock Has Something to Say

One line in the voice of an alarm clock waking its owner at 5 AM, for the
[make.fun bounty](https://make.fun/bounty/u-starguin-your-alarm-clock-has-something-to-say-c50d866b)
`u-starguin-your-alarm-clock-has-something-to-say-c50d866b` (Growth one-liner).

## The entry

> It's 5 AM — I have no eyes, no coffee and no snooze button of my own, yet I'm awake on time, so get up before I tell the sun you're making it rise first again.

159 characters, one line, spoken by the clock itself. The clock is
quietly put-upon: it has no eyes, no coffee and no snooze button of its
own, yet it is the one awake on time. The turn is the closing threat —
it will tell the sun the owner is making it rise first again — a line
that could only come from a clock at 5 AM, before even the sun is up.

## How it was chosen

Draft v1 was a plain bossy order ("It is 5 AM. Wake up now, because if
you hit snooze again I will keep ringing until you finally get out of
bed.", 110 chars): on-subject but generic, no personality beyond volume
and no surprise. The final revision keeps the 5 AM anchor, gives the
clock a specific, consistent voice (tender, smug, long-suffering), and
moves the punch to the last clause, where the sun becomes the witness.

## Run

```sh
node main.ts   # writes /output/entry.txt, deterministically
```

Node 22 stdlib only, no network, no input. Repeated runs produce
byte-identical output. `main.ts` asserts the gate itself: 1–200 characters,
non-whitespace, single line.

## License

MIT — see [LICENSE](LICENSE).
