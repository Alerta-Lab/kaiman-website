import { unified } from 'unified';
import remarkParse from 'remark-parse';

type Node = { type: string; value?: string; url?: string; children?: Node[] };
const text = (node: Node): string => node.type === 'html' ? '' : node.value ?? node.children?.map(text).join('') ?? '';

/** Recognize only standalone signup links and their quoted callout; keep their UTM. */
export function signupCta(block: string) {
	const tree = unified().use(remarkParse).parse(block);
	if (tree.children.length !== 1) return null;
	let node: Node = tree.children[0];
	const callout = node.type === 'blockquote';
	if (callout) {
		if (node.children?.length !== 1) return null;
		node = node.children[0];
	}
	if (node.type !== 'paragraph') return null;
	const children = node.children ?? [];
	const links: Node[] = [];
	const walk = (n: Node) => { if (n.type === 'link') links.push(n); else n.children?.forEach(walk); };
	walk(node);
	if (links.length !== 1 || !links[0].url) return null;
	const link = links[0];
	try {
		const url = new URL(link.url!);
		if (url.protocol !== 'https:' || url.hostname !== 'app.kaimanstudio.ai' || url.pathname !== '/auth/register' || url.username || url.password || url.port) return null;
	} catch { return null; }
	// Ordinary inline signup links in prose are not converted into cards.
	const remaining = (n: Node): string => n === link ? '' : n.value ?? n.children?.map(remaining).join('') ?? '';
	if (!callout && remaining(node).trim()) return null;
	if (callout && children.some(child => !['strong', 'text', 'link'].includes(child.type))) return null;
	return { url: link.url!, label: text(link), headline: remaining(node).trim() };
}

/** Keep one signup callout after the editorial content and before its FAQ heading. */
export function normalizeSignupCtas(markdown: string) {
	const blocks = markdown.replace(/\r\n/g, '\n').split(/\n\s*\n/);
	const calls: { index: number; cta: NonNullable<ReturnType<typeof signupCta>> }[] = [];
	let fenced = false;
	let faqIndex = -1;
	for (let index = 0; index < blocks.length; index++) {
		const block = blocks[index];
		const fences = (block.match(/^\s*(?:`{3,}|~{3,})/gm) ?? []).length;
		if (fenced || fences) { if (fences % 2) fenced = !fenced; continue; }
		if (/^(?:#{1,6}\s*)?(?:\*\*|__)?(?:preguntas frecuentes|frequently asked questions|faq)(?:\*\*|__)?\s*:?$/i.test(block.trim())) { faqIndex = index; break; }
		const cta = signupCta(block);
		if (cta) calls.push({ index, cta });
	}
	if (!calls.length || faqIndex < 0) return markdown;
	const final = calls[calls.length - 1].cta;
	const headline = calls.find(call => call.cta.headline)?.cta.headline ?? '';
	const escape = (value: string) => value.replace(/[\\\[\]*_`<>]/g, '\\$&');
	const callout = `> ${headline ? `**${escape(headline)}** ` : ''}[${escape(final.label)}](${final.url})`;
	const remove = new Set(calls.map(call => call.index));
	return blocks.flatMap((block, index) => index === faqIndex ? [callout, block] : remove.has(index) ? [] : [block]).join('\n\n');
}
