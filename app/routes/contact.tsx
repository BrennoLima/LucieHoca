import { StoryForm } from '~/contact/StoryForm';
import { profile } from '~/content';
import { pageMeta } from '~/seo';
import { Moth } from '~/ui/Moth';

export function meta() {
	return pageMeta({
		title: `Contact · ${profile.name}`,
		description: `Commission ${profile.name} for a picture book, an editorial piece, an event or a brand. Tell her the story.`,
		path: '/contact',
	});
}

export default function Contact() {
	return (
		<div className='contact'>
			<header className='page-head'>
				<h1 className='heading'>
					Tell me the story
					<Moth className='heading-moth' />
				</h1>
				<p className='lede'>
					Every picture starts with one. Tell me who it’s for and what kind of world it lives in, and I’ll write back
					within a few days.
				</p>
			</header>
			<div className='contact-body'>
				<StoryForm />
				<aside className='contact-aside' aria-labelledby='reach-title'>
					<h2 id='reach-title' className='heading text-2xl'>
						Prefer to write directly?
					</h2>
					<ul>
						<li>
							<a href={`mailto:${profile.email}`}>{profile.email}</a>
						</li>
						<li>
							<a href={profile.phone.href}>{profile.phone.label}</a>
						</li>
						<li>{profile.location}</li>
						<li>
							<a href={profile.instagram}>Instagram</a> · <a href={profile.linkedin}>LinkedIn</a>
						</li>
					</ul>
				</aside>
			</div>
		</div>
	);
}
