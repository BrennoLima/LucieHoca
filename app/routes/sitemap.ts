import { pieces, siteUrl } from '~/content';

export function loader() {
	const urls = ['/', ...pieces.map((piece) => `/work/${piece.slug}`), '/about', '/contact']
		.map((path) => `\t<url><loc>${siteUrl}${path}</loc></url>`)
		.join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
