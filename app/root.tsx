import type { ReactNode } from 'react';
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import type { Route } from './+types/root';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@fontsource/cormorant-garamond/latin-700-italic.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import interRegular from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
import cormorantItalic from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2?url';
import './app.css';

export const links: Route.LinksFunction = () => [
	{ rel: 'preload', href: interRegular, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
	{ rel: 'preload', href: cormorantItalic, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
	{ rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
	{ rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
	{ rel: 'manifest', href: '/site.webmanifest' },
];

export function Layout({ children }: { children: ReactNode }) {
	return (
		// The head script adds .js before React hydrates.
		<html lang='en' suppressHydrationWarning>
			<head>
				<meta charSet='utf-8' />
				<meta name='viewport' content='width=device-width, initial-scale=1' />
				<meta name='theme-color' content='#F8F4FE' />
				<script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js')` }} />
				<Meta />
				<Links />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let details = 'Something went wrong while loading this page.';
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		details = error.status === 404 ? 'That page doesn’t exist.' : error.statusText || details;
	} else if (import.meta.env.DEV && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<main className='mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-4 p-6'>
			<h1 className='heading text-4xl'>Oh dear.</h1>
			<p>{details}</p>
			<Link to='/' className='button'>
				Back to the home page
			</Link>
			{stack && <pre className='w-full overflow-x-auto text-xs'>{stack}</pre>}
		</main>
	);
}
