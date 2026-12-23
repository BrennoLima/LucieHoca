// Turns the print masters in originals/ into screen-sized files in public/img/ and records their
// sizes in app/images.json. Run with `npm run images` after adding or replacing a master; commit
// the output so the host never needs sharp.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SRC = new URL('../originals/', import.meta.url);
const OUT = new URL('../public/img/', import.meta.url);
const MANIFEST = new URL('../app/images.json', import.meta.url);

/** Master file name to the slug the site uses. Keep in step with `pieces` in app/content.ts. */
const works = {
	'Illustration1.jpg': 'the-watchful-leopard',
	'Illustration2.jpg': 'fishy-business',
	'Illustration3.jpg': 'monster-house',
	'Illustration4.jpg': 'the-night-courier',
	'Illustration5.jpg': 'when-the-birds-came-in',
	'Illustration6.jpg': 'the-alchemist',
	'Illustration7.jpg': 'bearer-of-light',
	'Illustration8.jpg': 'the-ember-guardian',
	'Illustration9.jpg': 'falling-through-dreams',
	'Illustration10.jpg': 'the-hidden-grotto',
	'Illustration11.jpg': 'the-moth-king',
	'Illustration12.jpg': 'cub-of-curiosity',
	'Illustration13.jpg': 'the-hanging-bat',
	'Illustration14.jpg': 'the-keeper-of-yarn',
	'Illustration15.jpg': 'the-framed-familiar',
};

const manifest = {};

/**
 * Writes `${name}-${size}.webp` and `.avif`, never enlarging, and records the real size. `size` caps
 * the longest edge, or only the width with `byWidth` (grid sizes, so portrait pieces aren't too narrow).
 */
async function variant(input, name, size, { avif = true, byWidth = false } = {}) {
	const resized = sharp(input)
		.rotate()
		.resize(size, byWidth ? null : size, { fit: 'inside', withoutEnlargement: true });
	const { data, info } = await resized.clone().webp({ quality: 76 }).toBuffer({ resolveWithObject: true });
	await writeFile(new URL(`${name}-${size}.webp`, OUT), data);
	if (avif) await resized.clone().avif({ quality: 50, effort: 4 }).toFile(fileURLToPath(new URL(`${name}-${size}.avif`, OUT)));
	manifest[`${name}-${size}`] = { width: info.width, height: info.height };
	return info;
}

await mkdir(new URL('work/', OUT), { recursive: true });

for (const [file, slug] of Object.entries(works)) {
	const input = await readFile(new URL(file, SRC));
	await variant(input, `work/${slug}`, 1600);
	for (const width of [320, 640, 960]) await variant(input, `work/${slug}`, width, { byWidth: true });
	console.log('work', slug);
}

const portrait = await readFile(new URL('lucie-about.png', SRC));
await variant(portrait, 'lucie-portrait', 900);

// The mark and wordmark keep their transparency; WebP handles alpha, AVIF isn't worth it at this size.
// Only the mushroom, book and stars: the name under them is set as real text on the site.
const markTop = await sharp(await readFile(new URL('lucie-hoca-logo2.png', SRC)))
	.extract({ left: 0, top: 0, width: 900, height: 575 })
	.toBuffer();
const mark = await sharp(markTop).trim().toBuffer();
await variant(mark, 'mark', 900, { avif: false });
await variant(mark, 'mark', 520, { avif: false });
await variant(mark, 'mark', 360, { avif: false });
await variant(mark, 'mark', 128, { avif: false });

// Open Graph card: the Alchemist on the left, the wordmark on parchment on the right.
const alchemist = await readFile(new URL('Illustration6.jpg', SRC));
const wordmark = await readFile(new URL('lucie-hoca.png', SRC));
const art = await sharp(alchemist).resize(630, 630, { fit: 'cover', position: 'top' }).toBuffer();
const words = await sharp(wordmark).resize({ width: 470 }).toBuffer();
const wordsMeta = await sharp(words).metadata();
const tagline = Buffer.from(
	`<svg xmlns="http://www.w3.org/2000/svg" width="570" height="60">
		<text x="285" y="36" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#7A5C8E">luciehoca.art</text>
	</svg>`,
);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F4EFEA' } })
	.composite([
		{ input: art, left: 0, top: 0 },
		{ input: words, left: 630 + Math.round((570 - 470) / 2), top: 190 },
		{ input: tagline, left: 630, top: 190 + (wordsMeta.height ?? 185) + 40 },
	])
	.jpeg({ quality: 84, mozjpeg: true })
	.toFile(fileURLToPath(new URL('../public/og.jpg', import.meta.url)));

await writeFile(MANIFEST, `${JSON.stringify(manifest, null, '\t')}\n`);
console.log('wrote', Object.keys(manifest).length, 'sizes');
