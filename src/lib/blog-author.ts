/** Editorial attribution for the current blog catalog. */
export const blogAuthor = { '@type': 'Person', name: 'Danilo Alvarez' } as const;

/** Imported bylines override the default only for the article that supplies them. */
export function articleAuthor(editorial?: { authorName?: string; authorBio?: string } | null) {
	return editorial?.authorName?.trim()
		? { '@type': 'Person' as const, name: editorial.authorName.trim(), ...(editorial.authorBio?.trim() ? { description: editorial.authorBio.trim() } : {}) }
		: blogAuthor;
}
