import { expect, it } from 'vitest';
import { normalizeSignupCtas, signupCta } from './signup-cta';
import { articleFaqEntries, articleFaqSchema, normalizeArticleFaq, renderArticleMarkdown } from './article-faq';
import { articleAuthor } from '../../lib/blog-author';

it('keeps the source signup URL and label without converting ordinary prose or other hosts', () => {
	const url = 'https://app.kaimanstudio.ai/auth/register?utm_source=blog&utm_campaign=example';
	expect(signupCta(`> **Tu siguiente paso.** [Prueba Kaiman](${url})`)).toEqual({ url, label: 'Prueba Kaiman', headline: 'Tu siguiente paso.' });
	expect(signupCta(`**[Prueba Kaiman](${url})**`)?.url).toBe(url);
	expect(signupCta(`Puedes [registrarte](${url}) cuando quieras.`)).toBeNull();
	expect(signupCta('[Ir](https://example.com/auth/register)')).toBeNull();
});

it('renders bold FAQ questions with same-block answers, preserves the following CTA, and matches schema', async () => {
	const markdown = '## Preguntas frecuentes\n\n**¿Cómo funciona?**\nCon tu marca.\n\nOtro párrafo.\n\n**¿Puedo probarlo?**\nSí.\n\n**[Empezar](https://app.kaimanstudio.ai/auth/register?utm_source=blog&utm_campaign=test)**';
	const entries = articleFaqEntries(markdown);
	const normalized = normalizeArticleFaq(markdown);
	expect(normalized).toContain('**Q: ¿Cómo funciona?**\n\nCon tu marca.');
	expect(normalizeArticleFaq(normalized)).toBe(normalized);
	expect(articleFaqEntries(normalized).map(({ question, answer }) => ({ question, answer }))).toEqual(entries.map(({ question, answer }) => ({ question, answer })));
	expect(entries.map(e => e.question)).toEqual(['¿Cómo funciona?', '¿Puedo probarlo?']);
	expect(entries[0].answer).toBe('Con tu marca.\n\nOtro párrafo.');
	const html = await renderArticleMarkdown(markdown, 'es');
	expect(html.match(/<details /g)).toHaveLength(2);
	expect(html).toContain('utm_source=blog&amp;utm_campaign=test');
	expect(html.indexOf('class="article-cta"')).toBeGreaterThan(html.lastIndexOf('</details>'));
	const schema = await articleFaqSchema(markdown);
	expect(schema?.mainEntity.map(e => e.name)).toEqual(entries.map(e => e.question));
	expect(schema?.mainEntity[0].acceptedAnswer.text).toContain('Otro párrafo.');
});

it('uses supplied attribution and preserves the existing author fallback', () => {
	expect(articleAuthor({ authorName: 'Johann Gamez', authorBio: 'Co-founder' })).toEqual({ '@type': 'Person', name: 'Johann Gamez', description: 'Co-founder' });
	expect(articleAuthor().name).toBe('Danilo Alvarez');
});

it('keeps one CTA immediately before FAQ, after the remaining content, preserving its UTM', async () => {
	const url = 'https://app.kaimanstudio.ai/auth/register?utm_source=blog&utm_campaign=images';
	const markdown = `Texto inicial.\n\n> **Crea tu primera imagen.** [Prueba gratis](${url})\n\n### ¿Cómo preparar la imagen?\n\nContenido posterior que debe conservarse.\n\n**[Prueba 14 días, con 300 créditos](${url})**\n\nUn último párrafo.\n\n## Preguntas frecuentes\n\n**¿Puedo probarlo?**\nSí.`;
	const normalized = normalizeSignupCtas(markdown);
	expect(normalizeSignupCtas(normalized)).toBe(normalized);
	const html = await renderArticleMarkdown(markdown, 'es');
	expect(html.match(/class="article-cta"/g)).toHaveLength(1);
	expect(html).toContain('utm_source=blog&amp;utm_campaign=images');
	expect(html).toContain('Prueba 14 días, con 300 créditos');
	expect(html.indexOf('class="article-cta"')).toBeGreaterThan(html.indexOf('Un último párrafo.'));
	expect(html.indexOf('class="article-cta"')).toBeLessThan(html.indexOf('<h2>Preguntas frecuentes'));
	expect(html).toContain('Contenido posterior que debe conservarse.');
});
