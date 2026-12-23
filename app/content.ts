import sizes from './images.json';

/** Everything the site says lives in this file. */

export const siteUrl = 'https://www.luciehoca.art';

export const profile = {
	name: 'Lucie Hoca',
	role: 'Illustrator & Visual Storyteller',
	location: 'Calgary, Alberta, Canada',
	email: 'hocalucie98@gmail.com',
	phone: { label: '+1 437-982-2579', href: 'tel:+14379822579' },
	instagram: 'https://www.instagram.com/luciehoca_illustration/',
	linkedin: 'https://www.linkedin.com/in/luciehoca',
	summary:
		'Lucie Hoca is an illustrator and visual storyteller based in Calgary, Canada. She paints surreal, narrative-driven worlds for picture books, editorial work, events and brands.',
	bio: [
		'I make illustrations that tell stories, stir a feeling and invite a closer look. I’m drawn to narrative, texture and the small details that turn an image into a world of its own.',
		'Alongside illustration, I work with event designers and planners on pieces that shape a room: illustrated concepts, layouts and decorative work for private and corporate events.',
		'Whether I’m working alone or with a team, I care about clear conversation and curious exploration. What keeps me going is the happiness a finished piece brings to someone.',
	],
	/** What she wants to be hired for. Lucie to confirm; this decides any gallery groupings later. */
	hireFor: [
		{ title: 'Picture books', text: 'Characters and worlds that carry a story from the first page to the last.' },
		{ title: 'Editorial', text: 'A single image that holds an idea, for magazines, covers and articles.' },
		{ title: 'Events and brands', text: 'Large illustrated pieces, invitations and decor that give a day its own world.' },
	],
};

/**
 * The contact form posts to Web3Forms. Create a key for the confirmed address at web3forms.com and
 * paste it here; keys are public by design. While it's empty the form opens the visitor's email app.
 */
export const formAccessKey = '';

type Sizes = Record<string, { width: number; height: number }>;

export interface Img {
	src: string;
	width: number;
	height: number;
	webp: string;
	avif?: string;
}

/** A picture made by scripts/images.mjs: `name` at each size, as WebP and optionally AVIF. */
function image(name: string, steps: number[], avif = true): Img {
	const found = steps.map((step) => ({ step, ...(sizes as Sizes)[`${name}-${step}`] }));
	const largest = found[found.length - 1];
	const set = (ext: string) =>
		found
			.filter((size, i) => i === 0 || size.width > found[i - 1].width)
			.map((size) => `/img/${name}-${size.step}.${ext} ${size.width}w`)
			.join(', ');
	return {
		src: `/img/${name}-${largest.step}.webp`,
		width: largest.width,
		height: largest.height,
		webp: set('webp'),
		avif: avif ? set('avif') : undefined,
	};
}

export const mark = image('mark', [128, 360, 520, 900], false);
export const portrait = image('lucie-portrait', [900]);

export interface ProcessStep {
	stage: 'Sketch' | 'Colour' | 'Final';
	image: Img;
	note: string;
}

/** Something small hidden in a picture, worth a closer look. */
export interface Detail {
	id: string;
	/** Centre of the detail, in percent of the picture's width and height. */
	x: number;
	y: number;
	/** Completes "Look closer at …". */
	label: string;
	/** Placeholder until Lucie writes her own. */
	caption: string;
}

export interface Piece {
	slug: string;
	title: string;
	/** Also the alt text: what's in the picture. */
	description: string;
	image: Img;
	details?: Detail[];
	process?: ProcessStep[];
}

const work = (slug: string, title: string, description: string, details?: Detail[]): Piece => ({
	slug,
	title,
	description,
	image: image(`work/${slug}`, [320, 640, 960, 1600]),
	details,
});

export const pieces: Piece[] = [
	work(
		'the-alchemist',
		'The Alchemist',
		'An old wizard in a tall hat studies a jar of tiny creatures by a window full of moons and stars, with a beetle riding on his hat.',
		[
			{
				id: 'beetle',
				x: 79,
				y: 39,
				label: 'the beetle on his hat',
				caption: 'A beetle has lived on his hat for years. He still hasn’t noticed.',
			},
			{
				id: 'mouse',
				x: 51,
				y: 90,
				label: 'the mouse by his robe',
				caption: 'Someone very small has been keeping count of the moons too.',
			},
		],
	),
	work(
		'the-hidden-grotto',
		'The Hidden Grotto',
		'A glowing cavern opens onto an orange moon over still water, with fireflies drifting past the shadow of a sea creature.',
		[
			{
				id: 'creature',
				x: 39,
				y: 64,
				label: 'the creature in the water',
				caption: 'It only comes up when the moon comes down to drink.',
			},
		],
	),
	work(
		'the-night-courier',
		'The Night Courier',
		'A red horned creature carries a heavy sack along a snowy path past lit cottages, seen through a round frame.',
		[
			{
				id: 'letter',
				x: 13,
				y: 41,
				label: 'the letter on the signpost',
				caption: 'Whatever is in the sack, the letter got there first.',
			},
		],
	),
	work(
		'when-the-birds-came-in',
		'When the Birds Came In',
		'Two children hide under their blankets as a flock of red birds pours through the bedroom window.',
		[
			{
				id: 'lamp',
				x: 15,
				y: 61,
				label: 'the bird on the lampshade',
				caption: 'This one found the warmest seat in the room.',
			},
			{
				id: 'shoe',
				x: 39,
				y: 91,
				label: 'the shoe on the floor',
				caption: 'One red shoe, left out in the hurry. The birds have opinions about it.',
			},
		],
	),
	work(
		'the-moth-king',
		'The Moth King',
		'A small crowned insect with great round eyes sits on a sunflower against a dark night.',
		[
			{
				id: 'crown',
				x: 54,
				y: 20,
				label: 'his crown',
				caption: 'The crown is a little too big. He’s growing into it.',
			},
		],
	),
	work(
		'bearer-of-light',
		'Bearer of Light',
		'A horned, many-eyed beast looks up as a bright star breaks through swirling clouds.',
	),
	work(
		'the-watchful-leopard',
		'The Watchful Leopard',
		'A wide-eyed leopard twists mid-motion against a dreamlike blue ground.',
	),
	work(
		'fishy-business',
		'Fishy Business',
		'Animal characters strike an absurd bargain, somewhere between a fable and an office meeting.',
	),
	work(
		'monster-house',
		'Monster House',
		'A distorted figure reaches toward a warped wooden house in a red landscape.',
	),
	work(
		'the-ember-guardian',
		'The Ember Guardian',
		'A fiery, sinewy creature steps out of the dark.',
	),
	work(
		'falling-through-dreams',
		'Falling Through Dreams',
		'A figure drifts through swirling currents, somewhere between sleep and waking.',
	),
	work(
		'cub-of-curiosity',
		'Cub of Curiosity',
		'A wide-eyed tiger cub pauses mid-step.',
	),
	work(
		'the-hanging-bat',
		'The Hanging Bat',
		'A small bat hangs quietly in the shadows, drawn in fine detail.',
		[
			{
				id: 'apple',
				x: 18,
				y: 88,
				label: 'the apple below',
				caption: 'One bite, and then a very long think about it.',
			},
		],
	),
	work(
		'the-keeper-of-yarn',
		'The Keeper of Yarn',
		'A small creature guards an enormous ball of yarn.',
	),
	work(
		'the-framed-familiar',
		'The Framed Familiar',
		'An animal portrait set inside an ornate frame, like a page from an antique book.',
		[
			{
				id: 'familiar',
				x: 31,
				y: 77,
				label: 'the little creature by its feet',
				caption: 'Every portrait needs someone small to witness it.',
			},
		],
	),
];

export function findPiece(slug: string | undefined) {
	return pieces.find((piece) => piece.slug === slug);
}
