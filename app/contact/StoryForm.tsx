import { useEffect, useState, type FormEvent } from 'react';
import { findPiece, formAccessKey, pieces, profile, siteUrl } from '~/content';
import { Picture } from '~/ui/Picture';

const ENDPOINT = 'https://api.web3forms.com/submit';

const audiences = ['A picture book', 'An editorial piece', 'An event', 'A brand', 'Something else'];

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mail';

function mailtoFor(fields: Record<string, string>) {
	const body = Object.entries(fields)
		.map(([label, value]) => `${label}: ${value}`)
		.join('\n\n');
	return `mailto:${profile.email}?subject=${encodeURIComponent(`A story from ${fields.Name}`)}&body=${encodeURIComponent(body)}`;
}

/**
 * "Tell me the story": who it's for, what kind of world, a few sentences and how to reply. Posts to
 * Web3Forms with or without JavaScript; with no access key yet it hands the story to the visitor's
 * email app instead.
 */
export function StoryForm() {
	const [status, setStatus] = useState<Status>('idle');
	const [picked, setPicked] = useState<string[]>([]);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const piece = findPiece(params.get('piece') ?? undefined);
		if (piece) setPicked([piece.title]);
		if (params.has('sent')) setStatus('sent');
	}, []);

	const toggle = (title: string) =>
		setPicked((current) => (current.includes(title) ? current.filter((t) => t !== title) : [...current, title]));

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		if (data.get('botcheck')) return;
		const name = String(data.get('name') ?? '').trim();
		const email = String(data.get('email') ?? '').trim();
		const fields = {
			Name: name,
			Email: email,
			'Who it’s for': String(data.get('for') ?? '') || 'Not said',
			'Worlds like': data.getAll('worlds').join(', ') || 'None picked',
			Story: String(data.get('story') ?? '').trim(),
		};

		if (!formAccessKey) {
			window.location.href = mailtoFor(fields);
			setStatus('mail');
			return;
		}

		setStatus('sending');
		try {
			const response = await fetch(ENDPOINT, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: formAccessKey,
					subject: `A story from ${name}`,
					from_name: 'luciehoca.art',
					replyto: email,
					...fields,
				}),
			});
			const result = (await response.json()) as { success?: boolean };
			if (!response.ok || !result.success) throw new Error('Not sent');
			setStatus('sent');
			setPicked([]);
			form.reset();
		} catch {
			setStatus('error');
		}
	}

	const posting = formAccessKey
		? { action: ENDPOINT, method: 'post' }
		: { action: `mailto:${profile.email}`, method: 'post', encType: 'text/plain' };

	return (
		<form {...posting} className='story-form' onSubmit={onSubmit}>
			{formAccessKey && (
				<>
					<input type='hidden' name='access_key' value={formAccessKey} />
					<input type='hidden' name='subject' value='A story from luciehoca.art' />
					<input type='hidden' name='from_name' value='luciehoca.art' />
					<input type='hidden' name='redirect' value={`${siteUrl}/contact?sent=1`} />
				</>
			)}
			<input type='checkbox' name='botcheck' className='hidden' tabIndex={-1} autoComplete='off' aria-hidden='true' />

			<fieldset className='field-group'>
				<legend className='field-legend'>Who is it for?</legend>
				<div className='chips'>
					{audiences.map((audience) => (
						<label key={audience} className='chip'>
							<input type='radio' name='for' value={audience} />
							<span>{audience}</span>
						</label>
					))}
				</div>
			</fieldset>

			<fieldset className='field-group'>
				<legend className='field-legend'>
					What kind of world? <span className='field-optional'>Optional: pick any pieces that feel close.</span>
				</legend>
				<ul className='worlds'>
					{pieces.map((piece) => (
						<li key={piece.slug}>
							<label className='world'>
								<input
									type='checkbox'
									name='worlds'
									value={piece.title}
									checked={picked.includes(piece.title)}
									onChange={() => toggle(piece.title)}
								/>
								<Picture image={piece.image} alt='' sizes='7rem' imgClassName='world-img' />
								<span className='world-title'>{piece.title}</span>
							</label>
						</li>
					))}
				</ul>
			</fieldset>

			<div className='field'>
				<label htmlFor='story' className='field-label'>
					Tell me the story
				</label>
				<p id='story-hint' className='field-hint'>
					A few sentences is plenty: what it is, who it’s for and when you need it.
				</p>
				<textarea id='story' name='story' rows={6} required aria-describedby='story-hint' />
			</div>

			<div className='field-row'>
				<div className='field'>
					<label htmlFor='name' className='field-label'>
						Your name
					</label>
					<input id='name' name='name' type='text' autoComplete='name' required />
				</div>
				<div className='field'>
					<label htmlFor='email' className='field-label'>
						Your email
					</label>
					<input id='email' name='email' type='email' autoComplete='email' required />
				</div>
			</div>

			<div className='form-end'>
				<button type='submit' className='button' disabled={status === 'sending'}>
					{status === 'sending' ? 'Sending…' : 'Send the story'}
				</button>
				<p role='status' className='form-status'>
					{status === 'sent' && 'Thank you. Your story is on its way, and Lucie will write back soon.'}
					{status === 'mail' && `Your email app should open with the story filled in. If it doesn’t, write to ${profile.email}.`}
					{status === 'error' && `That didn’t send. Please try again, or write to ${profile.email}.`}
				</p>
			</div>
		</form>
	);
}
