import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { pieces, profile, siteUrl } from '~/content';
import { pageMeta } from '~/seo';
import { Moth } from '~/ui/Moth';
import { Picture } from '~/ui/Picture';

export function meta() {
	return [
		...pageMeta({
			title: `${profile.name} · ${profile.role}`,
			description: profile.summary,
			path: '/',
		}),
		{
			'script:ld+json': {
				'@context': 'https://schema.org',
				'@type': 'Person',
				name: profile.name,
				jobTitle: 'Illustrator',
				url: siteUrl,
				address: { '@type': 'PostalAddress', addressLocality: 'Calgary', addressRegion: 'AB', addressCountry: 'CA' },
				sameAs: [profile.instagram, profile.linkedin],
			},
		},
	];
}

const featured = pieces[0];

export default function Home() {
	return (
		<>
			<section className='hero' aria-labelledby='hero-title'>
				<div className='hero-words'>
					<p className='hero-kicker'>{profile.role}</p>
					<h1 id='hero-title' className='heading hero-title'>
						{profile.name}
					</h1>
					<p className='lede'>
						I paint surreal, story-filled worlds for picture books, editorial work, events and brands, from a small
						studio in Calgary.
					</p>
					<p className='hero-actions'>
						<a href='#work' className='button'>
							See the work
						</a>
						<Link to='/contact' className='button-quiet'>
							Tell me the story
						</Link>
					</p>
				</div>
				<Link to={`/work/${featured.slug}`} className='hero-art'>
					<span className='hero-frame'>
						<Picture
							image={featured.image}
							alt={featured.description}
							sizes='(min-width: 64rem) 30rem, 80vw'
							priority
							imgClassName='hero-img'
						/>
						<Moth className='hero-moth' />
					</span>
					<span className='hero-caption'>{featured.title}</span>
				</Link>
			</section>

			<section id='work' className='work' aria-labelledby='work-title'>
				<div className='work-head' data-reveal>
					<h2 id='work-title' className='heading text-5xl'>
						The work
					</h2>
					<p className='lede'>Open any piece to look closer: most of them have something small hidden inside.</p>
				</div>
				<ul className='gallery'>
					{pieces.map((piece) => (
						<li key={piece.slug} data-reveal>
							<Link to={`/work/${piece.slug}`} className='card'>
								<span className='card-frame'>
									<Picture
										image={piece.image}
										alt={piece.description}
										sizes='(min-width: 64rem) 22rem, calc(50vw - 2.5rem)'
										imgClassName='card-img'
									/>
									{piece.details && (
										<span
											className='card-peek'
											aria-hidden='true'
											style={
												{
													'--peek': `image-set(url('/img/work/${piece.slug}-640.avif') type('image/avif'), url('/img/work/${piece.slug}-640.webp') type('image/webp'))`,
													'--x': `${piece.details[0].x}%`,
													'--y': `${piece.details[0].y}%`,
												} as CSSProperties
											}
										/>
									)}
								</span>
								<h3 className='card-title'>{piece.title}</h3>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</>
	);
}
