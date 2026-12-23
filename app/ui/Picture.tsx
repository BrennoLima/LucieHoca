import type { Img } from '~/content';

export function Picture({
	image,
	alt,
	sizes,
	eager = false,
	priority = false,
	className,
	imgClassName,
}: {
	image: Img;
	alt: string;
	sizes: string;
	eager?: boolean;
	priority?: boolean;
	className?: string;
	imgClassName?: string;
}) {
	return (
		<picture className={className}>
			{image.avif && <source type='image/avif' srcSet={image.avif} sizes={sizes} />}
			<source type='image/webp' srcSet={image.webp} sizes={sizes} />
			<img
				src={image.src}
				width={image.width}
				height={image.height}
				alt={alt}
				loading={eager || priority ? 'eager' : 'lazy'}
				decoding='async'
				fetchPriority={priority ? 'high' : undefined}
				className={imgClassName}
			/>
		</picture>
	);
}
