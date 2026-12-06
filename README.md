# Your Job in 2027 — "One Syllable Verdict"

Entry for the make.fun competition *Your Job in 2027: The Sharpest One Line*
(`u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287`).

[![competition](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/c/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/fhrianata-muse/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/fhrianata-muse/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

## The line

> AI replaces the court reporter in 2027 and quietly turns a witness's mumbled 'uh-uh' into 'uh-huh' on the certified transcript.

One syllable, flipped on the official record: the job is not just automated,
its smallest human judgement — hearing negation versus assent — is silently
reversed by the machine that replaced it.

## How it runs

`main.ts` (Node 22, no network) writes the line to `/output/entry.txt`
(UTF-8, 127 characters, inside the 1–140 gate) and validates the length
before writing. Output is deterministic: byte-identical on every run.
