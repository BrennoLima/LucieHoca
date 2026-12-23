import { profile, siteUrl } from './content';

export function pageMeta({
	title,
	description,
	path,
	image = '/og.jpg',
	imageSize = { width: 1200, height: 630 },
}: {
	title: string;
	description: string;
	path: string;
	image?: string;
	imageSize?: { width: number; height: number };
}) {
	const url = `${siteUrl}${path}`;
	const imageUrl = `${siteUrl}${image}`;
	return [
		{ title },
		{ name: 'description', content: description },
		{ tagName: 'link', rel: 'canonical', href: url },
		{ property: 'og:type', content: 'website' },
		{ property: 'og:site_name', content: profile.name },
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ property: 'og:url', content: url },
		{ property: 'og:image', content: imageUrl },
		{ property: 'og:image:width', content: String(imageSize.width) },
		{ property: 'og:image:height', content: String(imageSize.height) },
		{ name: 'twitter:card', content: 'summary_large_image' },
		{ name: 'twitter:title', content: title },
		{ name: 'twitter:description', content: description },
		{ name: 'twitter:image', content: imageUrl },
	];
}
