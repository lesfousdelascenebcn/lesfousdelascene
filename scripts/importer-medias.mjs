// Importe les médias utilisés par le site depuis l'export de la médiathèque WordPress.
//
// Usage : npm run medias -- "C:\chemin\vers\export-medias"
//
// Le dossier d'export contient des sous-dossiers par année et mois (2025/10/…).
// Le script repère toutes les images et PDF cités dans src/ (chemins /uploads/…),
// les copie dans public/uploads/ en gardant la même arborescence, et réduit les
// photos à 2000 px de large au maximum pour alléger le site.
import { readdir, readFile, mkdir, copyFile, stat } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) {
  console.error('Indique le dossier de l\'export des médias : npm run medias -- "<dossier>"');
  process.exit(1);
}

async function* fichiers(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* fichiers(p);
    else yield p;
  }
}

const utilises = new Set();
for await (const f of fichiers('src')) {
  if (!/\.(md|ya?ml|astro|ts)$/.test(f)) continue;
  const txt = await readFile(f, 'utf8');
  for (const m of txt.matchAll(/\/uploads\/[^\s"')\]]+/g)) utilises.add(m[0]);
}

// Index de l'export : "2025/10/fichier.jpg" -> chemin complet
const index = new Map();
for await (const f of fichiers(source)) {
  const rel = f.slice(source.length).replace(/\\/g, '/').replace(/^\/+/, '');
  const m = rel.match(/(\d{4}\/\d{2}\/[^/]+)$/);
  if (m) index.set(m[1], f);
}

let ok = 0, manquants = [];
for (const chemin of [...utilises].sort()) {
  const cle = chemin.replace('/uploads/', '');
  const src = index.get(cle);
  if (!src) { manquants.push(chemin); continue; }
  const dest = join('public', chemin);
  await mkdir(dirname(dest), { recursive: true });
  const ext = extname(dest).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    const img = sharp(src).rotate().resize({ width: 2000, withoutEnlargement: true });
    await (ext === '.png' ? img.png({ compressionLevel: 9 }) : ext === '.webp' ? img.webp({ quality: 80 }) : img.jpeg({ quality: 80, mozjpeg: true })).toFile(dest);
  } else {
    await copyFile(src, dest);
  }
  ok++;
}
console.log(`${ok} médias importés dans public/uploads/.`);
if (manquants.length) {
  console.log(`${manquants.length} introuvables dans l'export :`);
  for (const m of manquants) console.log('  ' + m);
}
