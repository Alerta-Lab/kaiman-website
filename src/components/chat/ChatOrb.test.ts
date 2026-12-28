import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { renderMessageText } from './ChatOrb';

const render = (content: string) => renderToStaticMarkup(createElement('div', null, renderMessageText(content)));
const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1]);

describe('chat message formatting', () => {
	it.each(['kaimanstudio.ai', 'www.kaimanstudio.ai', 'app.kaimanstudio.ai'])(
		'links the approved HTTPS host %s in both formats', host => {
			const url = `https://${host}/auth/register?plan=business`;
			const html = render(`${url}\n[prueba gratis](${url})`);
			expect(hrefs(html)).toEqual([url, url]);
			expect(html).toContain('>prueba gratis</a>');
			expect(html.match(/target="_blank" rel="noopener noreferrer"/g)).toHaveLength(2);
			expect(html).toContain('underline');
			expect(html).toContain('focus-visible:outline');
		},
	);

	it.each([
		'https://otrositio.com',
		'https://app.kaimanstudio.ai.otrositio.com',
		'https://evilkaimanstudio.ai',
		'https://kaimanstudio.ai@otrositio.com',
		'https://otrositio.com/https://app.kaimanstudio.ai',
		'https://usuario@kaimanstudio.ai',
		'https://app.kaimanstudio.ai\\@otrositio.com',
		'http://app.kaimanstudio.ai',
		'javascript:alert(1)',
		'/auth/register',
		'https://',
	])('keeps unapproved or invalid destinations as text: %s', url => {
		const html = render(`${url}\n[prueba gratis](${url})`);
		expect(hrefs(html)).toEqual([]);
		expect(html).toContain('[prueba gratis]');
	});

	it.each(['.', ',', ')', '**', '.,)**'])('excludes trailing %s from bare links', suffix => {
		const html = render(`Visita https://app.kaimanstudio.ai${suffix}`);
		expect(hrefs(html)).toEqual(['https://app.kaimanstudio.ai']);
		expect(html).toContain(`</a>${suffix}`);
	});

	it('excludes trailing punctuation in a Markdown destination', () => {
		expect(hrefs(render('[prueba gratis](https://app.kaimanstudio.ai.,)'))).toEqual(['https://app.kaimanstudio.ai']);
	});

	it('links both formats inside bold text and preserves ordinary bold and newlines', () => {
		const html = render('**Hola**\n**https://app.kaimanstudio.ai**\n**[prueba gratis](https://kaimanstudio.ai)**\nAdiós');
		expect(html).toContain('<strong class="font-semibold">Hola</strong>');
		expect(html.match(/<strong class="font-semibold"><a /g)).toHaveLength(2);
		expect(hrefs(html)).toEqual(['https://app.kaimanstudio.ai', 'https://kaimanstudio.ai']);
		expect(html.match(/\n/g)).toHaveLength(3);
	});

	it('preserves paths, queries, fragments and case-insensitive HTTPS host names', () => {
		const url = 'HTTPS://APP.KAIMANSTUDIO.AI/auth/register?plan=pro#trial';
		expect(hrefs(render(url))).toEqual([url]);
	});

	it('escapes HTML instead of injecting it, including inside link labels', () => {
		const html = render('<img src=x onerror=alert(1)>\n[<script>alert(1)</script>](https://kaimanstudio.ai)');
		expect(html).not.toMatch(/<(?:img|script)\b/);
		expect(html).toContain('&lt;img');
		expect(html).toContain('&lt;script&gt;');
		expect(hrefs(html)).toEqual(['https://kaimanstudio.ai']);
	});
});
