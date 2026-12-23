import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
	route('sitemap.xml', 'routes/sitemap.ts'),
	route('robots.txt', 'routes/robots.ts'),
	layout('studio/Studio.tsx', [
		index('routes/home.tsx'),
		route('work', 'routes/work.tsx'),
		route('work/:slug', 'routes/piece.tsx'),
		route('about', 'routes/about.tsx'),
		route('contact', 'routes/contact.tsx'),
		route('*', 'routes/not-found.tsx'),
	]),
] satisfies RouteConfig;
