# One Image: A Snowman Waiting in Line for Hot Coffee

[![make.fun competition](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![make.fun rank](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/mikeytenji/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/rank.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![make.fun reward](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/mikeytenji/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/reward.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)

A single wordless image for the make.fun bounty. A round snowman in
a teal scarf has waited his turn in the coffee-shop queue -- three
bundled-up customers still line up behind him -- and has finally
reached the counter, where the barista slides him a huge steaming
mug of hot coffee with latte art. He is already melting, drips
falling from his head and twig fingers, a puddle spreading under
his base, yet his sparkling eyes and wide grin say he wants the one
drink that could melt him, and he wants it now. No text anywhere;
the joke lands in a single glance.

## How it works

`main.ts` is a small Node/TypeScript program. It locates `entry.png`
(1024x1024, under 1 MiB) beside itself, validates the PNG signature,
the exact dimensions from the IHDR header, and the size limit, then
copies the artwork byte-for-byte to `entry.png` inside
`MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is unset),
resolving absolute and relative output paths correctly and verifying
the copied size matches the source.

## License

MIT — see `LICENSE`.
