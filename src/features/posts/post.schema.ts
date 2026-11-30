import { z } from 'zod';
import { cleanMetadataValue } from './metadata-values';

export const slugify = (value: string) =>
	value
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export const postInputSchema = z.object({
	title: z.string().trim().min(3),
	slug: z.string().trim().min(3).max(140).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
	excerpt: z.string().trim().min(20),
	markdown: z.string().trim().min(20),
	status: z.enum(['draft', 'published']).default('draft'),
	locale: z.enum(['es', 'en']).default('es'),
	seoTitle: z.string().trim().transform(value => cleanMetadataValue(value, 'seoTitle')).pipe(z.string().min(3)),
	seoDescription: z.string().trim().transform(value => cleanMetadataValue(value, 'seoDescription')).pipe(z.string().min(20)),
	coverUrl: z.url().or(z.string().regex(/^\/blog-generated\/[0-9a-f-]+\.webp$/)).or(z.literal('')).optional(),
	coverAlt: z.string().trim().max(160).optional(),
	tags: z.array(z.string().trim().min(2).max(50)).max(8).default([]),
	categoryId: z.uuid().nullable().optional(),
	translationGroupId: z.uuid().optional(),
	editorial: z.object({ coverCaption: z.string().max(2000), coverPrompt: z.string().max(12000), bodyAlt: z.string().max(500), bodyCaption: z.string().max(2000), bodyPrompt: z.string().max(12000), authorName: z.string().trim().min(1).max(200).optional(), authorBio: z.string().trim().max(2000).optional(), coverWidth: z.number().int().positive().optional(), coverHeight: z.number().int().positive().optional(), socialImageUrl: z.url().optional() }).optional(),
});

export type PostInput = z.infer<typeof postInputSchema>;
