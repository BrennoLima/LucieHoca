import { Link } from 'react-router';
import { findPiece, portrait, profile } from '~/content';
import { pageMeta } from '~/seo';
import { ProcessStrip } from '~/studio/ProcessStrip';
import { Picture } from '~/ui/Picture';

export function meta() {
	return pageMeta({
		title: `About · ${profile.name}`,
		description: `${profile.name} is an illustrator in Calgary who paints picture-book worlds, editorial images and illustrated pieces for events and brands.`,
		path: '/about',
	});
}

const finished = findPiece('the-alchemist');

export default function About() {
	return (
		<>
			<div className='about'>
				<Picture
					image={portrait}
					alt={`A painted portrait of ${profile.name} among stars and a glowing lantern.`}
					sizes='(min-width: 48rem) 24rem, 80vw'
					priority
					className='about-portrait'
				/>
				<div className='about-words'>
					<h1 className='heading text-5xl'>About Lucie</h1>
					{profile.bio.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
					<h2 className='heading mt-4 text-3xl'>What I make</h2>
					<ul className='hire-for'>
						{profile.hireFor.map((item) => (
							<li key={item.title}>
								<strong>{item.title}.</strong> {item.text}
							</li>
						))}
					</ul>
					<p>
						<Link to='/contact' className='button'>
							Let’s work together
						</Link>
					</p>
				</div>
			</div>

			<section className='about-process' aria-labelledby='process-title'>
				<h2 id='process-title' className='heading text-4xl' data-reveal>
					How a piece comes together
				</h2>
				<ProcessStrip
					steps={[
						{
							stage: 'Sketch',
							note: 'Loose pencil thumbnails until the story reads at a glance, then one careful drawing.',
						},
						{
							stage: 'Colour',
							note: 'A small palette chosen for the mood, built up in layers of texture and light.',
						},
						{
							stage: 'Final',
							note: 'The details go in last: a beetle on a hat, a mouse in a pocket, something to find.',
							image: finished?.image,
							alt: finished ? `${finished.title}, finished` : undefined,
						},
					]}
				/>
			</section>
		</>
	);
}
