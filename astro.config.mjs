// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// Pixel size of a WebP file, read from its header (lossy, lossless and extended forms).
function webpSize(file) {
  const b = readFileSync(file);
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') {
    const n = b.readUInt32LE(21);
    return [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1];
  }
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  throw new Error(`img-dims: not a WebP file: ${file}`);
}

// After the build, give every <img> its width and height so the page does not jump as images load.
// shortcut: WebP files served from public/ only; switch to astro:assets if other formats or srcset are needed.
const imgDims = {
  name: 'img-dims',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      let n = 0;
      for (const f of readdirSync(root, { recursive: true })) {
        if (!String(f).endsWith('.html')) continue;
        const file = join(root, String(f));
        const html = readFileSync(file, 'utf8');
        const out = html.replace(/<img\b(?![^>]*\swidth=)[^>]*?\ssrc="(\/[^"?#]+\.webp)"[^>]*>/g, (tag, src) => {
          const [w, h] = webpSize(join(root, decodeURI(src)));
          n++;
          return tag.replace('<img', `<img width="${w}" height="${h}"`);
        });
        if (out !== html) writeFileSync(file, out);
      }
      logger.info(`set width and height on ${n} images`);
    },
  },
};

export default defineConfig({
  site: 'https://ramoradev.com',
  trailingSlash: 'always',
  integrations: [sitemap(), imgDims],
});
