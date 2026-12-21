# One Image: A Snowman Waiting in Line for Hot Coffee

[![make.fun competition](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![make.fun rank](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/mikeytenji/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/rank.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![make.fun reward](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/mikeytenji/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/reward.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)

A single wordless image for the make.fun bounty. A tall snowman in
earmuffs and a teal scarf waits patiently in the middle of a coffee-shop
queue, bundled-up customers ahead of him and behind him. At the counter,
a barista hands over a steaming cup, and one huge curl of steam drifts
straight back into the snowman's carrot nose. He is already melting —
drips fall from his chin and twig fingers, a puddle spreads under his
base, his worried eyes never leave the steam — yet he holds his place
in line for the one drink that could melt him. No text anywhere; the
joke lands in a single glance.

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
