/** The small moth that turns up around the site. */
export function Moth({ className }: { className?: string }) {
	return (
		<svg viewBox='0 0 40 32' className={className} aria-hidden='true'>
			<g
				stroke='var(--color-plum)'
				strokeWidth='1.2'
				strokeLinejoin='round'
			>
				<path d='M20 14 C12 2 2 4 4 13 C6 19 14 18 20 16 Z' fill='var(--color-rose)' />
				<path d='M20 14 C28 2 38 4 36 13 C34 19 26 18 20 16 Z' fill='var(--color-rose)' />
				<path d='M20 16 C13 18 8 26 13 28 C17 29 19 22 20 18 Z' fill='var(--color-lilac-deep)' />
				<path d='M20 16 C27 18 32 26 27 28 C23 29 21 22 20 18 Z' fill='var(--color-lilac-deep)' />
				<circle cx='11' cy='11' r='1.8' fill='var(--color-plum)' stroke='none' />
				<circle cx='29' cy='11' r='1.8' fill='var(--color-plum)' stroke='none' />
			</g>
			<g stroke='var(--color-plum)' strokeWidth='1.2' strokeLinecap='round' fill='none'>
				<ellipse cx='20' cy='17' rx='1.8' ry='6.5' fill='var(--color-plum)' />
				<path d='M19.4 11 C18 6 15 5 13 4 M20.6 11 C22 6 25 5 27 4' />
			</g>
		</svg>
	);
}
