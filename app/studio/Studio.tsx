import { useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { mark, profile } from '~/content';
import { Moth } from '~/ui/Moth';
import { useReveal } from '~/ui/useReveal';

const nav = [
	{ to: '/#work', label: 'Work', current: (path: string) => path === '/' || path.startsWith('/work') },
	{ to: '/about', label: 'About', current: (path: string) => path === '/about' },
	{ to: '/contact', label: 'Contact', current: (path: string) => path === '/contact' },
];

/** The frame around every page: header, footer, and the scroll reveals. */
export default function Studio() {
	const { pathname } = useLocation();
	const mainRef = useRef<HTMLElement>(null);
	useReveal(mainRef, pathname);

	return (
		<div className='studio'>
			<a href='#main' className='skip-link'>
				Skip to content
			</a>
			<header className='studio-bar'>
				<Link to='/' className='studio-brand'>
					<img
						src={mark.src}
						srcSet={mark.webp}
						sizes='(min-width: 48rem) 6rem, 4.5rem'
						width={mark.width}
						height={mark.height}
						alt=''
					/>
					<span>{profile.name}</span>
				</Link>
				<nav aria-label='Main' className='studio-nav'>
					<ul>
						{nav.map((item) => {
							const current = item.current(pathname);
							return (
								<li key={item.to}>
									<Link
										to={item.to}
										className={current ? 'active' : undefined}
										aria-current={current ? 'page' : undefined}
									>
										{item.label}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
			</header>

			<main id='main' ref={mainRef} className='studio-main'>
				<Outlet />
			</main>

			<footer className='studio-foot'>
				<div className='studio-foot-inner'>
					<div>
						<p className='studio-foot-title'>
							Have a story that needs pictures?
							<Moth className='foot-moth' />
						</p>
						<Link to='/contact' className='button'>
							Tell me the story
						</Link>
					</div>
					<ul className='studio-foot-links'>
						<li>
							<a href={`mailto:${profile.email}`}>{profile.email}</a>
						</li>
						<li>
							<a href={profile.phone.href}>{profile.phone.label}</a>
						</li>
						<li>
							<a href={profile.instagram}>Instagram</a>
						</li>
						<li>
							<a href={profile.linkedin}>LinkedIn</a>
						</li>
						<li>{profile.location}</li>
					</ul>
				</div>
				<p className='studio-foot-small'>
					© {new Date().getFullYear()} {profile.name}. All illustrations are hers; please ask before using them.
				</p>
			</footer>
		</div>
	);
}
