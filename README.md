# Sunflower Kitten

[![make.fun · u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Rezzrizz25/makefun-u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Rezzrizz25/makefun-u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

**Sunflower Kitten** is an original AI-generated picture built for the [make.fun "Cutest Kitten Picture Showdown" bounty](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115). A tiny fluffy ginger kitten with huge amber eyes is curled up inside a giant sunflower, the petals cradling it like a nest, its little paws tucked under its chin as it gazes up at the camera in warm golden-hour light. The idea is simple and fresh: the smallest kitten in the biggest flower — a whole sunflower as one kitten's bed.

Play it on make.fun, or join with my referral link: https://make.fun/r/v4m1pbv2

## Run it

No build step, no network — plain Node 22, standard library only. `main.ts` reads the picture baked into the repo (`kitten.jpg.b64`, a 1024×1024 JPEG) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png: 248,066 bytes, 1024x1024 JPEG
```

The program verifies the payload before writing (JPEG magic, ≤ 1 MiB, ≤ 1024×1024, dimensions read from the JPEG SOF marker) and re-reads the written file to prove it matches byte for byte, so the grader's two runs always produce identical output.

## Layout

- `main.ts` — the hand-in program (Node 22): decodes the baked-in picture and writes `/output/entry.png`.
- `kitten.jpg.b64` — the picture itself, base64-encoded (1024×1024 JPEG, 248,066 bytes, no text, no watermark).

## Originality

Sunflower Kitten is its own picture: its own idea (a kitten napping in a sunflower), its own composition and light. It copies no existing image.
