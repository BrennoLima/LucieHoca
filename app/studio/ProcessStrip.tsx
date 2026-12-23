import type { Img } from '~/content';
import { Picture } from '~/ui/Picture';

export interface Step {
	stage: string;
	note: string;
	image?: Img;
	alt?: string;
}

const icons: Record<string, string> = {
	Sketch: 'M4 20l3.5-1 10-10-2.5-2.5-10 10L4 20Zm11-13.5 2.5 2.5',
	Colour: 'M12 3c-3 4-6 7-6 10.5a6 6 0 0 0 12 0C18 10 15 7 12 3Z',
	Final: 'M4 4h16v16H4zM7 16l3.5-4 3 3 2-2.5L18 16',
};

/** Sketch, colour, final. Steps without a picture show a small ink drawing of the step instead. */
export function ProcessStrip({ steps, headingLevel = 3 }: { steps: Step[]; headingLevel?: 2 | 3 }) {
	const Heading = headingLevel === 2 ? 'h2' : 'h3';
	return (
		<ol className='process'>
			{steps.map((step, i) => (
				<li key={step.stage} className='process-step' data-reveal>
					<div className='process-art'>
						{step.image ? (
							<Picture image={step.image} alt={step.alt ?? ''} sizes='(min-width: 48rem) 18rem, 80vw' />
						) : (
							<svg viewBox='0 0 24 24' aria-hidden='true' className='process-icon'>
								<path
									d={icons[step.stage] ?? icons.Final}
									fill='none'
									stroke='currentColor'
									strokeWidth='1.4'
									strokeLinejoin='round'
									strokeLinecap='round'
								/>
							</svg>
						)}
					</div>
					<Heading className='process-title'>
						<span className='process-number'>{i + 1}</span> {step.stage}
					</Heading>
					<p>{step.note}</p>
				</li>
			))}
		</ol>
	);
}
