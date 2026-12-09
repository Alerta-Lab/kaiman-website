import { expect, it } from 'vitest';
import { articleTables } from './article-tables';
import { renderArticleMarkdown } from './article-faq';

it('keeps comparison values and links, providing column labels and row headings', async () => {
	const html = await renderArticleMarkdown('| Herramienta | Uso | Precio |\n| --- | --- | --- |\n| Canva | Diseño | [Ver precio](https://example.com/pricing) |\n| Kaiman | Creación y publicación | $49 |', 'es');
	expect(html).toContain('class="article-comparison"');
	expect(html).toContain('<th scope="col">Uso</th>');
	expect(html).toContain('<th scope="row">Canva</th>');
	expect(html).toContain('<td data-label="Uso">Diseño</td>');
	expect(html).toContain('href="https://example.com/pricing"');
	expect(html).toContain('Creación y publicación');
	expect(html.match(/<table>/g)).toHaveLength(1);
});

it('escapes attribute quotes and preserves tables with spanning cells', () => {
	const html = articleTables('<table><thead><tr><th>Tool</th><th>Brand "voice" &amp; tone</th></tr></thead><tbody><tr><td>A</td><td>B</td></tr></tbody></table>', 'en');
	expect(html).toContain('data-label="Brand &quot;voice&quot; &amp; tone"');
	const spanning = '<table><tbody><tr><td colspan="2">Overview</td></tr></tbody></table>';
	expect(articleTables(spanning, 'es')).toBe(spanning);
});
