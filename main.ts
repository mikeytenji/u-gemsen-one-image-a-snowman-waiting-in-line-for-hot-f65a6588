// One Image: A Snowman Waiting in Line for Hot Coffee
//
// The gag, in one glance: a round snowman in a teal scarf has waited
// his turn in the coffee-shop queue -- three bundled-up customers
// still line up behind him -- and has finally reached the counter,
// where the barista slides him a huge steaming mug of hot coffee.
// He is already melting, drips falling and a puddle spreading under
// his base, yet his sparkling eyes and wide grin say he wants the
// one drink that could finish him off, and he wants it now.
//
// This program delivers the finished artwork: it validates entry.png
// (a real PNG, exactly 1024x1024, at most 1 MiB) and copies it
// byte-for-byte into MAKEFUN_OUTPUT_DIR.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE: number[] = [137, 80, 78, 71, 13, 10, 26, 10];

const scriptDir: string = dirname(fileURLToPath(import.meta.url));

// The artwork ships beside this file; the working directory is only a
// fallback for harnesses that launch the program from the repo root.
const searchPaths: string[] = [
  join(scriptDir, "entry.png"),
  resolve(process.cwd(), "entry.png"),
];
const sourcePath: string | undefined = searchPaths.find((candidate: string) =>
  existsSync(candidate),
);
if (sourcePath === undefined) {
  throw new Error("entry.png was not found beside main.ts or in the working directory");
}

// Resolve the output directory correctly for both shapes the harness
// may hand us: an absolute path must be used as-is (joining it onto
// the repo directory would point inside a read-only tree), and a
// relative path is resolved against the working directory. When the
// variable is unset or blank, fall back to the conventional /output.
function resolveOutputDir(): string {
  const requested: string = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (requested.length === 0) {
    return "/output";
  }
  return isAbsolute(requested) ? requested : resolve(process.cwd(), requested);
}

const artwork: Buffer = readFileSync(sourcePath);

// A PNG starts with an 8-byte signature, then the IHDR chunk whose
// width and height sit at byte offsets 16 and 20 (big-endian).
if (artwork.length < 24) {
  throw new Error("entry.png is too short to hold a PNG header: " + artwork.length + " bytes");
}
const signatureMatches: boolean = PNG_SIGNATURE.every(
  (expected: number, index: number) => artwork[index] === expected,
);
if (!signatureMatches) {
  throw new Error("entry.png does not start with the PNG signature");
}
// The first chunk after the signature must be IHDR; its four type
// bytes ("IHDR") sit at offsets 12..15, right before the dimensions.
const ihdrType: number[] = [73, 72, 68, 82];
const ihdrMatches: boolean = ihdrType.every(
  (expected: number, index: number) => artwork[12 + index] === expected,
);
if (!ihdrMatches) {
  throw new Error("entry.png first PNG chunk is not IHDR");
}
const width: number = artwork.readUInt32BE(16);
const height: number = artwork.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  throw new Error(
    "entry.png must be " + EXPECTED_WIDTH + "x" + EXPECTED_HEIGHT +
      ", but it is " + width + "x" + height,
  );
}
if (artwork.length > MAX_BYTES) {
  throw new Error("entry.png is " + artwork.length + " bytes, over the 1 MiB limit");
}

const outputDir: string = resolveOutputDir();
if (existsSync(outputDir) && !statSync(outputDir).isDirectory()) {
  throw new Error("MAKEFUN_OUTPUT_DIR exists but is not a directory: " + outputDir);
}
mkdirSync(outputDir, { recursive: true });

const destinationPath: string = join(outputDir, "entry.png");
copyFileSync(sourcePath, destinationPath);

// Byte-for-byte means the copy must weigh exactly what the source did.
const copiedBytes: number = statSync(destinationPath).size;
if (copiedBytes !== artwork.length) {
  throw new Error(
    "copied entry.png is " + copiedBytes + " bytes, source is " + artwork.length + " bytes",
  );
}

console.log(
  "Wrote " + destinationPath + " (" + width + "x" + height + ", " + copiedBytes + " bytes)",
);
