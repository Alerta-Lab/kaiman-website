import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp}', {
	eager: true,
});

const byRel = new Map<string, ImageMetadata>();
for (const [key, mod] of Object.entries(modules)) {
	const rel = key.replace(/^\.\.\/assets\//, '');
	byRel.set(rel, mod.default);
}

/** Resolve an image under `src/assets/` (e.g. `origin/main.png`). */
export function landingImage(rel: string): ImageMetadata {
	const image = byRel.get(rel);
	if (!image) {
		throw new Error(`Missing landing asset: src/assets/${rel}`);
	}
	return image;
}

/** First existing candidate under `src/assets/`. */
export function landingImageMaybe(...rels: string[]): ImageMetadata | null {
	for (const rel of rels) {
		const image = byRel.get(rel);
		if (image) return image;
	}
	return null;
}

const WIDTH_STEPS = [320, 640, 960, 1280, 1920] as const;

/** Width variants that do not exceed the source width. */
export function responsiveWidths(sourceWidth: number): number[] {
	const widths = WIDTH_STEPS.filter((width) => width <= sourceWidth);
	if (widths.length === 0) return [sourceWidth];
	if (widths[widths.length - 1] !== sourceWidth && sourceWidth < 1920) {
		widths.push(sourceWidth);
	}
	return widths;
}
