import type { Config } from '@react-router/dev/config';
import { pieces } from './app/content';

export default {
	ssr: false,
	prerender: [
		'/',
		...pieces.map((piece) => `/work/${piece.slug}`),
		'/about',
		'/contact',
		'/sitemap.xml',
		'/robots.txt',
	],
} satisfies Config;
