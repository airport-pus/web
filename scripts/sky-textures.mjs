import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// The seeds and sample order are part of the artwork. Keep them stable across builds.
function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32 - 0.5;
  };
}

const clamp = (value) => Math.max(0, Math.min(1, value));
const mix = (a, b, t) => a + (b - a) * t;

function smooth(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

// Bayer threshold at one cell of a repeating 16 × 16 grid.
function threshold(x, y) {
  let rank = 0;
  for (let bit = 0; bit < 4; bit++) {
    rank = 4 * rank + 2 * ((x ^ y) & 1) + (y & 1);
    x >>= 1;
    y >>= 1;
  }
  return (rank + 0.5) / 256;
}

function encode(pixels, width, height) {
  return sharp(pixels, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, effort: 6 })
    .toBuffer();
}

// Both textures use a 2 × 2 threshold grid. The globe fades one scanline at a time.
function dither(width, height, rowStep, opacity) {
  const pixels = Buffer.alloc(width * height * 4, 255);
  for (let y = 0; y < height; y += rowStep) {
    for (let x = 0; x < width; x += 2) {
      const alpha = Math.round(255 * opacity(x, y, threshold(x >> 1, y >> 1)));
      const offset = (y * width + x) * 4 + 3;
      pixels[offset] = pixels[offset + 4] = alpha;
      if (rowStep === 2) pixels[offset + 4 * width] = pixels[offset + 4 * width + 4] = alpha;
    }
  }
  return encode(pixels, width, height);
}

function skyTransition() {
  const width = 2048;
  const height = 320;
  const random = randomSource(135570);
  const noise = Array.from({ length: 512 }, random);
  function ripple(u, scale) {
    const i = Math.floor(u * scale);
    return mix(noise[scale + i], noise[scale + ((i + 1) % scale)], smooth(u * scale - i));
  }

  // Periodic boundaries let the sky repeat horizontally without a seam.
  const edges = Array.from({ length: width / 2 }, (_, column) => {
    const u = (2 * column) / width;
    const angle = 2 * Math.PI * u;
    const detail = ripple(u, 7) * 0.06 + ripple(u, 25) * 0.044 + ripple(u, 105) * 0.028;
    const wave =
      0.055 * Math.sin(2 * angle - 0.63) +
      0.037 * Math.cos(3 * angle + 0.39) +
      0.016 * Math.cos(5 * angle + 0.8) +
      detail;
    return {
      top: 0.02 + 0.53 * (wave + 0.016 * Math.cos(5 * angle)),
      bottom: 0.98 + 0.53 * (wave + 0.023 * Math.sin(4 * angle + 0.75)),
    };
  });

  return dither(width, height, 2, (x, y, cutoff) => {
    const v = (y + 1) / height;
    const { top, bottom } = edges[x / 2];
    const t = clamp((v - top) / (bottom - top));
    const density = mix(t, smooth(t), 0.72) ** 1.53;
    const jitter = random() * 0.36 * Math.sqrt(4 * density * (1 - density));
    const dot = density + jitter >= cutoff ? 1 : 0;
    const edge = smooth(t / 0.17) * smooth((1 - t) / 0.17);
    const strength = mix(smooth(t), dot, edge);
    return 1 - mix(smooth(v), strength, smooth(v / 0.13) * smooth((1 - v) / 0.13));
  });
}

// Both desktop and mobile use this mask at the lower edge of the globe.
function globeFade() {
  const width = 768;
  const height = 216;
  const random = randomSource(5455);
  const noise = Float32Array.from({ length: width * (height / 2) }, random);
  return dither(width, height, 1, (x, y, cutoff) => {
    const t = clamp((y / (height - 1) - 0.025) / 0.95);
    const density = t * 0.72 + smooth(t) * 0.28;
    const jitter = noise[(y >> 1) * width + x / 2];
    return density + 1.07 * Math.sqrt(density * (1 - density)) * jitter > cutoff ? 0 : 1;
  });
}

export function skyGrain() {
  const size = 256;
  const random = randomSource(1202319);
  const pixels = Buffer.alloc(size * size * 4);
  const noise = Float32Array.from(
    { length: size * size },
    () => Math.sqrt(3) * (random() + random() + random() + random()),
  );
  // Wrap adjacent samples on both axes so the grain tiles seamlessly.
  const at = (x, y) => noise[(y & 255) * size + (x & 255)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const neighbors = at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1);
      const value = 0.97 * at(x, y) + 0.12 * neighbors;
      const step = Math.min(16, Math.round(Math.abs(value) * 6.5));
      pixels.set(value > 0 ? [255, 255, 255, step * 6] : [42, 67, 94, step * 2], (y * size + x) * 4);
    }
  }
  return encode(pixels, size, size);
}

export async function generateSkyTextures() {
  const directory = new URL('../.generated/sky/', import.meta.url);
  await mkdir(directory, { recursive: true });
  const textures = {
    'sky-dither.webp': skyTransition,
    'sky-dither-mobile.webp': globeFade,
    'sky-grain.webp': skyGrain,
  };
  await Promise.all(
    Object.entries(textures).map(async ([name, generate]) => {
      const file = new URL(name, directory);
      const bytes = await generate();
      // Next can read its configuration more than once. Don't trigger a dev refresh.
      const previous = await readFile(file).catch((error) => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!previous?.equals(bytes)) await writeFile(file, bytes);
    }),
  );
}
