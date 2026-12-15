import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const imageDir = path.resolve('src/assets/images');
const entries = await fs.readdir(imageDir, { withFileTypes: true });
const sourceImages = entries
  .filter((entry) => entry.isFile() && /\\.(jpe?g)$/i.test(entry.name))
  .map((entry) => entry.name);

if (sourceImages.length === 0) {
  throw new Error('No source JPEG images found in src/assets/images');
}

await Promise.all(sourceImages.map(async (fileName) => {
  const inputPath = path.join(imageDir, fileName);
  const outputPath = path.join(imageDir, fileName.replace(/\\.jpe?g$/i, '.webp'));

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 1920,
      height: 1920,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({
      quality: 78,
      effort: 5,
      smartSubsample: true,
    })
    .toFile(outputPath);

  const [source, optimized] = await Promise.all([
    fs.stat(inputPath),
    fs.stat(outputPath),
  ]);
  const reduction = Math.round((1 - optimized.size / source.size) * 100);
  console.log(
    `${fileName}: ${(source.size / 1024).toFixed(0)} KB → ${(optimized.size / 1024).toFixed(0)} KB (${reduction}% smaller)`
  );
}));

console.log(`Optimized ${sourceImages.length} images to WebP.`);
