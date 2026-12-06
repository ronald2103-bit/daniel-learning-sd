// Membuat ikon & layar pembuka Android dari logo singa (dijalankan otomatis oleh GitHub Actions).
const sharp = require('sharp');
(async () => {
  const d = __dirname;
  await sharp(`${d}/logo.svg`, { density: 400 }).resize(1024, 1024).png().toFile(`${d}/icon-only.png`);
  await sharp(`${d}/logo-foreground.svg`, { density: 400 }).resize(1024, 1024).png().toFile(`${d}/icon-foreground.png`);
  await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#6d4aed' } }).png().toFile(`${d}/icon-background.png`);
  const lion = await sharp(`${d}/logo.svg`, { density: 400 }).resize(900, 900).png().toBuffer();
  for (const f of ['splash.png', 'splash-dark.png'])
    await sharp({ create: { width: 2732, height: 2732, channels: 4, background: '#5b3fe0' } })
      .composite([{ input: lion, gravity: 'center' }]).png().toFile(`${d}/${f}`);
  console.log('Ikon singa siap');
})().catch(e => { console.error(e); process.exit(1); });
