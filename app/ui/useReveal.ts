import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { RefObject } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

let hydrated = false;

/**
 * Anything marked `data-reveal` settles onto the page, like a print being laid down, as it scrolls
 * into view. Runs again whenever `key` changes, so each new page gets its own reveal.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, key: string) {
	useGSAP(
		() => {
			// On the first load the prerendered page is already painted; hiding what's on screen would flash.
			const firstLoad = !hydrated;
			hydrated = true;
			if (prefersReducedMotion()) return;

			const items = gsap.utils
				.toArray<HTMLElement>('[data-reveal]', scope.current)
				.filter((item) => !firstLoad || item.getBoundingClientRect().top > window.innerHeight);
			if (!items.length) return;

			// Opacity only, never visibility: waiting items stay readable by screen readers and reachable by Tab.
			gsap.set(items, { opacity: 0, y: 36, rotate: (i: number) => (i % 2 ? 1.5 : -1.5) });
			const show = (targets: Element[], stagger = 0) =>
				gsap.to(targets, {
					opacity: 1,
					y: 0,
					rotate: 0,
					duration: 0.75,
					ease: 'power3.out',
					stagger,
					overwrite: true,
					clearProps: 'transform,opacity',
				});
			ScrollTrigger.batch(items, { start: 'top 92%', once: true, onEnter: (batch) => show(batch, 0.09) });

			const onFocus = (event: FocusEvent) => {
				const item = (event.target as Element).closest('[data-reveal]');
				if (item && items.includes(item as HTMLElement)) gsap.set(item, { clearProps: 'transform,opacity' });
			};
			const root = scope.current;
			root?.addEventListener('focusin', onFocus);
			return () => root?.removeEventListener('focusin', onFocus);
		},
		{ scope, dependencies: [key], revertOnUpdate: true },
	);
}
