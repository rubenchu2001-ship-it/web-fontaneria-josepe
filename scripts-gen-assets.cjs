const sharp = require('sharp');
const fs = require('fs');

const IMG_DIR = 'src/assets/images';

async function toWebp(file, { width, quality }) {
  const inputPath = `${IMG_DIR}/${file}`;
  const outputPath = `${IMG_DIR}/${file.replace(/\.png$/i, '.webp')}`;
  let pipeline = sharp(inputPath);
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp({ quality }).toFile(outputPath);
  const before = fs.statSync(inputPath).size;
  const after = fs.statSync(outputPath).size;
  console.log(
    `${file} -> ${outputPath.split('/').pop()} : ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`
  );
}

async function main() {
  await toWebp('plumber_hero_madrid_1780763371586.png', { width: 1600, quality: 80 });
  await toWebp('copper_pipes_background_1780767953291.png', { width: 900, quality: 70 });
  await toWebp('calcified_old_tap_1780763531226.png', { width: 900, quality: 82 });
  await toWebp('premium_gold_faucet_1780763387611.png', { width: 900, quality: 82 });
  await toWebp('madrid_heritage_footer_background_1780768553085.png', { width: 900, quality: 70 });
  console.log('Conversión a WebP completada.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
