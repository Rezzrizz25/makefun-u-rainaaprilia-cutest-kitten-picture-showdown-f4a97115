// SUNFLOWER KITTEN — the hand-in program (Node 22, standard library only).
// It writes one AI-generated picture of a kitten to /output/entry.png:
// a tiny ginger kitten curled up inside a giant sunflower, looking up at
// the camera with huge amber eyes in warm golden-hour light.
//
// The picture is baked into this repository as kitten.jpg (a 1024x1024
// JPEG, 248,066 bytes), so the program needs no network and writes
// byte-identical output on every run. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program runs twice in the grader and both runs must write the same
// bytes: it writes nothing time-dependent, so they do.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the output directory FIRST, then write only inside it.
mkdirSync(out, { recursive: true });

// The kitten picture lives next to this program as a plain binary JPEG.
// Read it as raw bytes — no decoding step, no network, no randomness.
const bytes = readFileSync(join(here, 'kitten.jpg'));

// The gate only accepts a whole PNG or JPEG, at most 1 MiB and 1024x1024.
// This payload is a JPEG: it must start with the SOI marker FF D8.
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  throw new Error('kitten payload is not a JPEG (missing FFD8 magic)');
}
if (bytes.length > 1048576) {
  throw new Error(`kitten payload too large: ${bytes.length} bytes > 1048576`);
}

// A well-formed JPEG ends with the EOI marker FF D9. If the payload were
// truncated in the repo, the gate would reject it — fail here instead.
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error('kitten payload is truncated (missing FFD9 end marker)');
}

// Read the JPEG dimensions straight out of its SOF marker, so a wrongly
// sized picture fails loudly here instead of at the sealed gate. Walk the
// marker segments from offset 2: each segment is FF <marker> <len-hi>
// <len-lo>, except the standalone markers D8, D9 and 01. SOF0/SOF2 (C0/C2)
// carry height then width as two big-endian 16-bit values.
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) throw new Error(`bad JPEG marker at offset ${i}`);
    const marker = buf[i + 1];
    if (marker === 0xd9) break; // EOI: no SOF found
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('no JPEG SOF marker found in kitten payload');
}

const { width, height } = jpegDimensions(bytes);
if (width > 1024 || height > 1024) {
  throw new Error(`kitten picture too large: ${width}x${height} > 1024x1024`);
}
console.log(`kitten picture: ${width}x${height} JPEG, ${bytes.length} bytes`);

const target = join(out, 'entry.png');
writeFileSync(target, bytes);

// Determinism self-check: the grader runs this program twice and both
// runs must write the same bytes, so prove the file on disk is exactly
// the payload we meant to write before reporting success.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error('written entry.png does not match the kitten payload');
}
const sha = createHash('sha256').update(bytes).digest('hex');
console.log(`wrote ${target}: ${bytes.length} bytes, sha256 ${sha}`);
console.log('determinism check passed: entry.png matches payload byte for byte');
