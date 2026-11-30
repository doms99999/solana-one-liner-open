# The Solana One-Liner Open

[![The Solana One-Liner Open](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/doms99999/solana-one-liner-open/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![Reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/doms99999/solana-one-liner-open/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73)

One line of copy pitching Solana to someone who has never used the network.

## The line (78 characters)

> On Solana, sending money costs less than the text you send to say you sent it.

## Why it works

The judge brief asks for a pitch that names something real the network does
well, says something specific and a little surprising, lands in few words
with a rhythm a reader could repeat to a friend, talks about the network
itself — not a coin, a price, or a promised return — and reads cleanly to
someone outside crypto.

- **Real and specific:** a transfer on Solana costs a fraction of a cent.
  That is a property of the network, not of the SOL token.
- **Surprising:** the fee is cheaper than the text message announcing the
  payment — a comparison anyone can feel, no jargon required.
- **Repeatable:** "you send to say you sent it" has a ring to it, and at
  78 characters the line is short enough that an exact tie goes our way
  (smaller text wins the size tie-break).
- **Honest:** it promises nothing about returns. It sells what the network
  does — move money for almost nothing — which is exactly the subject the
  brief asks for.

## How it runs

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), with a 1–200 character gate guard and a
single-line / no-trailing-newline guard. No network, no inputs.

```sh
node main.ts
cat /output/entry.txt
```
