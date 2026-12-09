import { cleanEditorialMarkdown, closingCtaPart, editorialLabel } from './editorial-markers';
import type { ImportLocale } from './word-import';
import { renderMarkdown } from '../../lib/markdown';
import { signupUrl } from '../../lib/plans';
import { normalizeSignupCtas, signupCta } from './signup-cta';
import { articleTables } from './article-tables';

const ctaMarker = (block: string, part: 'hook-line' | 'headline') => {
	return closingCtaPart(block) === part || block.trim() === `<!-- kaiman:cta-${part} -->`;
};

const faqQuestion = (block: string) => {
	const [first, ...answer] = block.trim().split('\n');
	const label = editorialLabel(first);
	const prefixed = /^(?:Q|P|Pregunta|Question)\s*\d*\s*:\s*(.+)$/i.exec(label);
	const boldQuestion = /^(?:__|\*\*).+(?:__|\*\*)$/.test(first) && /\?$/.test(label);
	return prefixed || boldQuestion ? { question: prefixed?.[1] ?? label, inlineAnswer: answer.join('\n').trim() } : null;
};
const answerText = (block: string) => block
	.replace(/^(?:__|\*\*)(?:A|R|Respuesta|Answer)\s*:\s*(?:__|\*\*)\s*/i, '')
	.replace(/^((?:__|\*\*)?)(?:A|R|Respuesta|Answer)\s*:\s*/i, '$1');
const faqBoundary = (block: string) => !!faqQuestion(block) || !!closingCtaPart(block) || !!signupCta(block) || /^<!--\s*kaiman:cta-/.test(block.trim()) || /^#{1,6}\s/.test(block) || /^SECTION\s+\d+\b/i.test(editorialLabel(block));
const isFaqHeading = (block: string) => /^(?:preguntas frecuentes|frequently asked questions|faq)$/i.test(editorialLabel(block));
const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** One parser feeds both visible disclosures and FAQPage, so their contents agree. */
export function articleFaqEntries(markdown: string) {
	const blocks = markdown.replace(/\r\n/g, '\n').split(/\n\s*\n/);
	const entries: { start: number; end: number; question: string; answer: string }[] = [];
	let inFaq = false, inFence = false;
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		const fences = (block.match(/^\s*(?:`{3,}|~{3,})/gm) ?? []).length;
		if (inFence || fences) { if (fences % 2) inFence = !inFence; continue; }
		if (isFaqHeading(block)) { inFaq = true; continue; }
		if (!inFaq) continue;
		const candidate = faqQuestion(block);
		if (!candidate) { if (faqBoundary(block)) inFaq = false; continue; }
		const answers: string[] = candidate.inlineAnswer ? [answerText(candidate.inlineAnswer)] : [];
		let end = i + 1, answerFence = false;
		while (end < blocks.length) {
			const next = blocks[end];
			if (!answerFence && faqBoundary(next)) break;
			answers.push(answers.length ? next : answerText(next));
			if ((next.match(/^\s*(?:`{3,}|~{3,})/gm) ?? []).length % 2) answerFence = !answerFence;
			end++;
		}
		if (!answers.join('').trim()) continue;
		entries.push({ start: i, end, question: candidate.question, answer: answers.join('\n\n') });
		i = end - 1;
	}
	return entries;
}

/** Persist explicit question/answer blocks understood by older deployed templates too. */
export function normalizeArticleFaq(markdown: string) {
	const blocks = markdown.replace(/\r\n/g, '\n').split(/\n\s*\n/);
	for (const entry of articleFaqEntries(markdown).reverse()) {
		blocks.splice(entry.start, entry.end - entry.start, `**Q: ${entry.question}**`, entry.answer);
	}
	return blocks.join('\n\n');
}

export async function articleFaqSchema(markdown: string) {
	const entries = articleFaqEntries(markdown);
	if (!entries.length) return null;
	return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: await Promise.all(entries.map(async entry => ({ '@type': 'Question', name: entry.question, acceptedAnswer: { '@type': 'Answer', text: await renderMarkdown(entry.answer) } }))) };
}

/** Render numbered or unnumbered Q/A entries without consuming the following section. */
export async function renderArticleMarkdown(markdown: string, locale: ImportLocale) {
	markdown = normalizeSignupCtas(markdown);
	const blocks = markdown.replace(/\r\n/g, '\n').split(/\n\s*\n/);
	const chunks: string[] = [];
	const entries = new Map(articleFaqEntries(markdown).map(entry => [entry.start, entry]));
	let ordinary: string[] = [];
	let inFence = false;
	const flush = async () => {
		if (ordinary.length) chunks.push(await renderMarkdown(cleanEditorialMarkdown(ordinary.join('\n\n'), locale)));
		ordinary = [];
	};
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		const fenceCount = (block.match(/^\s*(?:`{3,}|~{3,})/gm) ?? []).length;
		if (inFence || fenceCount) {
			ordinary.push(block);
			if (fenceCount % 2) inFence = !inFence;
			continue;
		}
		if (ctaMarker(block, 'hook-line') && blocks[i + 1] && blocks[i + 2] && ctaMarker(blocks[i + 2], 'headline') && blocks[i + 3]) {
			await flush();
			const hook = await renderMarkdown(blocks[i + 1]);
			const headline = await renderMarkdown(blocks[i + 3]);
			const button = locale === 'es' ? 'Crear cuenta en Kaiman' : 'Create a Kaiman account';
			chunks.push(`<aside class="article-cta"><div class="article-cta-headline">${headline}</div><div class="article-cta-hook">${hook}</div><a href="${signupUrl}">${button}</a></aside>`);
			i += 3;
			continue;
		}
		const cta = signupCta(block);
		if (cta) {
			await flush();
			chunks.push(`<aside class="article-cta">${cta.headline ? `<div class="article-cta-headline"><p>${escapeHtml(cta.headline)}</p></div>` : ''}<a href="${escapeHtml(cta.url)}">${escapeHtml(cta.label)}</a></aside>`);
			continue;
		}
		const entry = entries.get(i);
		if (!entry) {
			ordinary.push(block);
			continue;
		}
		await flush();
		const answerHtml = await renderMarkdown(entry.answer);
		chunks.push(`<details class="article-faq"><summary>${escapeHtml(entry.question)}<span aria-hidden="true">+</span></summary><div>${answerHtml}</div></details>`);
		i = entry.end - 1;
	}
	await flush();
	return articleTables(chunks.join('\n'), locale);
}
