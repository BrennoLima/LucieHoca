import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Detail, Piece } from '~/content';
import { Picture } from '~/ui/Picture';

/**
 * The illustration with small ink rings on its hidden details. Choosing one zooms the picture in on
 * it and shows a caption; "See the whole picture" (or Escape) zooms back out. Without JavaScript the
 * picture shows plain and the captions are listed underneath.
 */
export function LookCloser({ piece }: { piece: Piece }) {
	const details = piece.details ?? [];
	const [active, setActive] = useState<Detail | null>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const backRef = useRef<HTMLButtonElement>(null);
	const lastId = useRef<string | null>(null);

	// The ring that was pressed is hidden while zoomed, so move focus to the way back, and return it after.
	useEffect(() => {
		if (active) {
			lastId.current = active.id;
			backRef.current?.focus();
		} else if (lastId.current) {
			stageRef.current?.querySelector<HTMLButtonElement>(`[data-detail='${lastId.current}']`)?.focus();
			lastId.current = null;
		}
	}, [active]);

	useEffect(() => {
		if (!active) return;
		const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [active]);

	const zoom = {
		'--ratio': piece.image.width / piece.image.height,
		...(active && { '--x': `${active.x}%`, '--y': `${active.y}%` }),
	} as CSSProperties;

	return (
		<figure className={`piece-figure${active ? ' is-looking' : ''}`}>
			<div ref={stageRef} className='piece-stage' style={zoom}>
				<div className='piece-zoom'>
					<Picture
						image={piece.image}
						alt={piece.description}
						sizes='(min-width: 64rem) 40rem, 92vw'
						priority
						imgClassName='piece-img'
					/>
				</div>
				{details.map((detail) => (
					<button
						key={detail.id}
						type='button'
						className='look-spot js-only'
						data-detail={detail.id}
						style={{ left: `${detail.x}%`, top: `${detail.y}%` }}
						aria-pressed={active?.id === detail.id}
						aria-label={`Look closer at ${detail.label}`}
						onClick={() => setActive(detail)}
					/>
				))}
				{active && (
					<button ref={backRef} type='button' className='look-back' onClick={() => setActive(null)}>
						See the whole picture
					</button>
				)}
			</div>

			<figcaption className='look-caption' aria-live='polite'>
				{active ? (
					active.caption
				) : details.length ? (
					<span className='look-hint js-only'>
						{details.length === 1 ? 'There’s something hidden here.' : 'There are things hidden here.'} Look closer at
						the rings.
					</span>
				) : null}
			</figcaption>

			{details.length > 0 && (
				<ul className='look-list no-js-only'>
					{details.map((detail) => (
						<li key={detail.id}>
							<strong>{detail.label[0].toUpperCase() + detail.label.slice(1)}.</strong> {detail.caption}
						</li>
					))}
				</ul>
			)}
		</figure>
	);
}
