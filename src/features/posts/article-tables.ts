/** Add row headings and mobile labels to tables produced by the sanitized Markdown renderer. */
export function articleTables(html: string, locale: 'es' | 'en') {
	return html.replace(/<table>([\s\S]*?)<\/table>/g, (original, content: string) => {
		if (/\b(?:rowspan|colspan)=/.test(content)) return original;
		const head = /<thead>([\s\S]*?)<\/thead>/.exec(content)?.[1];
		const headers = head ? [...head.matchAll(/<th>([\s\S]*?)<\/th>/g)].map(match => match[1].replace(/<[^>]*>/g, '').trim().replace(/"/g, '&quot;')) : [];
		if (headers.length < 2) return original;
		const body = content.replace(/<thead>([\s\S]*?)<\/thead>/, (_: string, rows: string) => `<thead>${rows.replace(/<th>/g, '<th scope="col">')}</thead>`)
			.replace(/<tbody>([\s\S]*?)<\/tbody>/, (_: string, rows: string) => `<tbody>${rows.replace(/<tr>([\s\S]*?)<\/tr>/g, (_: string, cells: string) => {
				let column = 0;
				return `<tr>${cells.replace(/<td>([\s\S]*?)<\/td>/g, (_: string, value: string) => {
					const index = column++;
					return index === 0 ? `<th scope="row">${value}</th>` : `<td data-label="${headers[index] ?? ''}">${value}</td>`;
				})}</tr>`;
			})}</tbody>`);
		return `<div class="article-comparison" style="--comparison-columns: ${headers.length}" role="region" aria-label="${locale === 'es' ? 'Tabla comparativa' : 'Comparison table'}"><table>${body}</table></div>`;
	});
}
