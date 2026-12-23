import { Link, useParams } from 'react-router';
import { findPiece, pieces, profile } from '~/content';
import { pageMeta } from '~/seo';
import { LookCloser } from '~/studio/LookCloser';
import { ProcessStrip } from '~/studio/ProcessStrip';
import { NotFound } from './not-found';
import type { Route } from './+types/piece';

export function meta({ params }: Route.MetaArgs) {
	const piece = findPiece(params.slug);
	if (!piece) return [{ title: `Page not found · ${profile.name}` }, { name: 'robots', content: 'noindex' }];
	return pageMeta({
		title: `${piece.title} · ${profile.name}`,
		description: `${piece.description} An illustration by ${profile.name}.`,
		path: `/work/${piece.slug}`,
	});
}

export default function PieceRoute() {
	const { slug } = useParams();
	const piece = findPiece(slug);
	if (!piece) return <NotFound />;

	const at = pieces.indexOf(piece);
	const prev = pieces[(at - 1 + pieces.length) % pieces.length];
	const next = pieces[(at + 1) % pieces.length];

	return (
		<article className='piece'>
			<p className='piece-back'>
				<Link to='/#work' className='link-quiet'>
					<span aria-hidden='true'>←</span> All the work
				</Link>
			</p>
			<div className='piece-body'>
				<LookCloser key={piece.slug} piece={piece} />
				<div className='piece-words'>
					<h1 className='heading text-5xl'>{piece.title}</h1>
					<p className='lede'>{piece.description}</p>
					<Link to={`/contact?piece=${piece.slug}`} className='button'>
						Commission something like this
					</Link>
				</div>
			</div>

			{piece.process && (
				<section className='piece-process' aria-labelledby='process-title'>
					<h2 id='process-title' className='heading text-3xl'>
						How it was made
					</h2>
					<ProcessStrip
						steps={piece.process.map((step) => ({ ...step, alt: `${piece.title}, ${step.stage.toLowerCase()} stage` }))}
					/>
				</section>
			)}

			<nav className='piece-nav' aria-label='More work' data-reveal>
				<Link to={`/work/${prev.slug}`} className='piece-nav-link'>
					<span className='piece-nav-kicker'>
						<span aria-hidden='true'>←</span> Previous
					</span>
					{prev.title}
				</Link>
				<Link to={`/work/${next.slug}`} className='piece-nav-link piece-nav-link--next'>
					<span className='piece-nav-kicker'>
						Next <span aria-hidden='true'>→</span>
					</span>
					{next.title}
				</Link>
			</nav>
		</article>
	);
}
