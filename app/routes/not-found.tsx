import { Link } from 'react-router';
import { profile } from '~/content';
import { Moth } from '~/ui/Moth';

export function meta() {
	return [{ title: `Page not found · ${profile.name}` }, { name: 'robots', content: 'noindex' }];
}

export function NotFound() {
	return (
		<div className='not-found'>
			<Moth className='not-found-moth' />
			<h1 className='heading text-5xl'>This page wandered off</h1>
			<p className='lede'>The moth looked everywhere. Maybe it’s somewhere in the work instead.</p>
			<p>
				<Link to='/#work' className='button'>
					See all the work
				</Link>
			</p>
		</div>
	);
}

export default function NotFoundRoute() {
	return <NotFound />;
}
