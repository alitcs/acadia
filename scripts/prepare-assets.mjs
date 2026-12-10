import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const source = process.env.ACADIA_ASSET_SOURCE || path.join(process.env.TEMP || '/tmp', 'acadia-site-review');
const output = path.resolve('public/images');
await mkdir(output, { recursive: true });
for (const [group, count] of [['residential', 5], ['commercial', 9], ['industrial', 4]]) {
  for (let i = 1; i <= count; i++) {
    const file = `${group}-${i}.jpg`;
    const input = path.join(source, file);
    try { await access(input); } catch {
      const response = await fetch(`https://acadiadrywall.ca/img/${group}/${i}.jpg`);
      if (!response.ok) throw new Error(`Cannot retrieve ${file}`);
      const { writeFile } = await import('node:fs/promises');
      await mkdir(source, { recursive: true });
      await writeFile(input, Buffer.from(await response.arrayBuffer()));
    }
    await sharp(input).rotate().webp({ quality: 85, effort: 6 }).toFile(path.join(output, file.replace('.jpg', '.webp')));
    await sharp(input).rotate().resize({ width: 360, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(path.join(output, file.replace('.jpg', '-small.webp')));
  }
}
// The supplied logo is a checked-in asset, not regenerated from the old site.
await access(path.join(output, 'acadialogo.png'));
// An actual portfolio image, never a stock representation of Acadia's work.
await sharp(path.join(source, 'residential-1.jpg')).resize(1200, 630, { fit: 'cover' }).composite([
  { input: Buffer.from('<svg width="1200" height="630"><rect width="1200" height="630" fill="#242720" fill-opacity=".78"/><text x="74" y="265" font-family="Arial,sans-serif" font-size="92" font-weight="bold" fill="white">ACADIA</text><text x="79" y="330" font-family="Arial,sans-serif" font-size="35" letter-spacing="12" fill="#eec15b">DRYWALL</text><text x="79" y="450" font-family="Arial,sans-serif" font-size="40" fill="white">The finish is everything.</text></svg>') }
]).jpeg({ quality: 85 }).toFile(path.join(output, 'social.jpg'));
console.log('Prepared 18 real project photos, responsive variants, logo and social image.');
