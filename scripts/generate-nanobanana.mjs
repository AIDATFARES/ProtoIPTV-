/**
 * Optional: replace the generated SVG artwork with Nano Banana (Gemini image) renders.
 *
 *   GEMINI_API_KEY=... npm run images:nanobanana            # all images
 *   GEMINI_API_KEY=... npm run images:nanobanana -- hero     # only outputs whose path contains "hero"
 *
 * Each render is resized/cropped to the exact size already used by the site and
 * saved as WebP, so no code changes are needed. Review every image before
 * publishing (no logos, text artefacts or real people).
 * Note: this script has not been run in this environment (no API key was available).
 */
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
if (!key) {
  console.error('Set GEMINI_API_KEY to use this script (see .env.example).');
  process.exit(1);
}

const { style, images } = JSON.parse(await readFile(path.join(root, 'scripts/nanobanana-prompts.json'), 'utf8'));
const filter = process.argv[2];

for (const img of images.filter((i) => !filter || i.out.includes(filter))) {
  const ratio = img.width / img.height;
  const aspect = ratio > 1.4 ? '3:2' : ratio > 1.2 ? '4:3' : '5:4';
  process.stdout.write(`Generating ${img.out} … `);
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${img.prompt}\n\n${style}` }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: aspect } },
    }),
  });
  if (!res.ok) {
    console.log(`failed (${res.status}): ${(await res.text()).slice(0, 200)}`);
    continue;
  }
  const json = await res.json();
  const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) {
    console.log('no image returned');
    continue;
  }
  const out = path.join(root, img.out);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(part.inlineData.data, 'base64'))
    .resize(img.width, img.height, { fit: 'cover' })
    .webp({ quality: 80, effort: 6 })
    .toFile(out);
  console.log('done');
}
