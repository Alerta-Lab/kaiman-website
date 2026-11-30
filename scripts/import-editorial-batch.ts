/** Reviewed bilingual Markdown batch. Dry run by default; --apply uploads supplied assets and creates drafts atomically. */
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { config } from 'dotenv';
import { neon } from '@neondatabase/serverless';
import { list, put } from '@vercel/blob';
import { postInputSchema, slugify, type PostInput } from '../src/features/posts/post.schema';
import { articleFaqEntries, normalizeArticleFaq, renderArticleMarkdown } from '../src/features/posts/article-faq';
import { normalizeSignupCtas, signupCta } from '../src/features/posts/signup-cta';

config({ quiet: true });
const source = process.argv[2];
const batch = process.argv[3];
if (!source || !/^\d{4}-\d{2}-\d{2}$/.test(batch ?? '')) throw new Error('Usage: tsx scripts/import-editorial-batch.ts <folder> <YYYY-MM-DD> [--apply]');
const apply = process.argv.includes('--apply');
const sql = neon(process.env.DATABASE_URL!);
const out = path.resolve('test-results', `batch-${batch}`);
await mkdir(out, { recursive: true });
const files = (await readdir(source)).filter(f => /^0[1-5]-.+-(es|en)\.md$/.test(f)).sort();
if (files.length !== 10) throw new Error('Expected exactly five bilingual articles.');
const groups = new Map<string, string>();
const alts = {
	es: ['Emprendedora de una panadería usando su teléfono para el marketing de su negocio.', 'Artesano fotografiando un bolso para crear imágenes de producto con IA.', 'Emprendedora usando una tableta para crear videos para su negocio.', 'Dueño de negocio trabajando en su computadora para crear su página web.', 'Creadora grabando contenido en una cafetería para una colaboración de marca.'],
	en: ['Bakery owner using her phone to market her business.', 'Craftsperson photographing a bag to create product images with AI.', 'Business owner using a tablet to create videos for her business.', 'Business owner working on a laptop to create his website.', 'Creator recording content in a café for a brand collaboration.'],
};
type BatchEditorial = NonNullable<PostInput['editorial']> & { approvedAt: null; bodyImageUrl: null; sourceBatch: string; sourceFile: string };
const rows: (PostInput & { id: string; translationGroupId: string; editorial: BatchEditorial; keyword: string; number: string; sourceSha256: string })[] = [];
const assets: { filename: string; pathname: string; alt: string; bytes: Buffer; sha256: string; url?: string }[] = [];
for (const file of files) {
	const locale = /-(es|en)\.md$/.exec(file)![1] as 'es' | 'en';
	const number = file.slice(0, 2);
	if (!groups.has(number)) groups.set(number, randomUUID());
	const raw = (await readFile(path.join(source, file), 'utf8')).replace(/\r\n/g, '\n');
	const marker = /^## BODY\s*$/m.exec(raw);
	if (!marker) throw new Error(`Missing BODY: ${file}`);
	const metadata = raw.slice(0, marker.index);
	const field = (label: string) => { const value = new RegExp(`^${label}: (.+)$`, 'm').exec(metadata)?.[1]?.trim(); if (!value) throw new Error(`Missing ${label}: ${file}`); return value; };
	const slug = field('SLUG').replace(/\s*\((?:nuevo|new)\)\s*$/i, '');
	const body = raw.slice(marker.index + marker[0].length).trim();
	const firstBreak = body.indexOf('\n\n');
	const excerpt = body.slice(0, firstBreak).trim();
	const markdown = normalizeSignupCtas(normalizeArticleFaq(body.slice(firstBreak).trim()));
	const keyword = field('PRIMARY KEYWORD');
	const coverAlt = alts[locale][Number(number) - 1];
	const editorial = { coverCaption: '', coverPrompt: '', bodyAlt: '', bodyCaption: '', bodyPrompt: '', approvedAt: null, bodyImageUrl: null, authorName: field(locale === 'es' ? 'AUTOR' : 'AUTHOR'), authorBio: field('BIO'), coverWidth: 1200, coverHeight: 630, sourceBatch: batch, sourceFile: file };
	const data = postInputSchema.parse({ title: field('TITLE'), slug, excerpt, markdown, seoTitle: field('TITLE'), seoDescription: field('META DESCRIPTION'), locale, status: 'draft', coverAlt, tags: [keyword], editorial });
	if (editorial.authorName !== 'Johann Gamez') throw new Error(`Unexpected author: ${file}`);
	if (articleFaqEntries(markdown).length !== 5) throw new Error(`Expected five FAQ entries: ${file}`);
	const ctas = markdown.split(/\n\s*\n/).map(signupCta).filter(Boolean);
	if (ctas.length !== 1 || ctas.some(c => !c!.url.includes(`utm_campaign=${slug}`))) throw new Error(`Unexpected CTA/UTM: ${file}`);
	const html = await renderArticleMarkdown(markdown, locale);
	if ((html.match(/<details /g) ?? []).length !== 5 || (html.match(/class="article-cta"/g) ?? []).length !== 1) throw new Error(`Rendering failed: ${file}`);
	if (number === '05') {
		const correction = locale === 'es' ? '¿Kaiman se encarga del acuerdo o del pago con el influencer?' : 'Does Kaiman handle the agreement or payment with the influencer?';
		if (!markdown.includes(correction)) throw new Error(`Missing influencer correction: ${file}`);
	}
	for (const [width, height] of [[1200, 630], [1080, 1080]]) {
		const filename = `${slug}-${width}x${height}.png`;
		const bytes = await readFile(path.join(source, 'covers', filename));
		if (bytes.toString('hex', 0, 8) !== '89504e470d0a1a0a' || bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== height) throw new Error(`Invalid cover: ${filename}`);
		assets.push({ filename, pathname: `blog/${batch}/${filename}`, bytes, alt: coverAlt, sha256: createHash('sha256').update(bytes).digest('hex') });
	}
	rows.push({ ...data, id: randomUUID(), translationGroupId: groups.get(number)!, editorial, keyword, number, sourceSha256: createHash('sha256').update(raw).digest('hex') });
}
if (groups.size !== 5 || [...groups.keys()].some(n => rows.filter(r => r.number === n).length !== 2)) throw new Error('Incomplete translation pairs.');
const before = await sql`select id, md5(row_to_json(posts)::text) as hash from posts order by id`;
const collisions = await sql`select id, slug, locale, status, editorial from posts where slug = any(${rows.map(r => r.slug)}::text[])`;
if (collisions.length) {
	if (collisions.length === 10 && collisions.every(p => p.editorial?.sourceBatch === batch)) { console.log('Batch already imported; existing drafts preserved.'); console.log(JSON.stringify(collisions.map(p => ({ id: p.id, locale: p.locale, slug: p.slug, status: p.status })), null, 2)); process.exit(0); }
	throw new Error('Existing article collision; no articles changed.');
}
const admins = await sql`select id from users order by created_at limit 2`;
if (admins.length !== 1) throw new Error('Select an explicit owner before importing into a multi-user database.');
console.log(JSON.stringify({ apply, articles: rows.length, translationGroups: groups.size, assets: assets.length, faqEntries: 50, category: 'Marketing con IA / AI marketing' }));
await writeFile(path.join(out, 'preflight.json'), JSON.stringify(rows, null, 2));
await writeFile(path.join(out, 'baseline.json'), JSON.stringify(before, null, 2));
if (!apply) process.exit(0);
if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('Missing Blob read/write token.');
const existing = new Map<string, string>();
let cursor: string | undefined;
do { const page = await list({ prefix: `blog/${batch}/`, cursor, token: process.env.BLOB_READ_WRITE_TOKEN }); page.blobs.forEach(b => existing.set(b.pathname, b.url)); cursor = page.hasMore ? page.cursor : undefined; } while (cursor);
for (const asset of assets) {
	asset.url = existing.get(asset.pathname);
	if (asset.url) {
		const response = await fetch(asset.url);
		if (!response.ok || createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex') !== asset.sha256) throw new Error(`Existing asset differs: ${asset.filename}`);
	} else asset.url = (await put(asset.pathname, asset.bytes, { access: 'public', contentType: 'image/png', addRandomSuffix: false, token: process.env.BLOB_READ_WRITE_TOKEN })).url;
	console.log(`Asset ready: ${asset.filename}`);
}
const tagRows = [...groups.keys()].map(n => ({ slug: slugify(rows.find(r => r.number === n && r.locale === 'es')!.keyword), name: rows.find(r => r.number === n && r.locale === 'es')!.keyword, name_en: rows.find(r => r.number === n && r.locale === 'en')!.keyword }));
const payload = rows.map(r => ({ ...r, tagSlug: tagRows.find(t => t.name === rows.find(p => p.number === r.number && p.locale === 'es')!.keyword)!.slug, coverUrl: assets.find(a => a.filename === `${r.slug}-1200x630.png`)!.url, editorial: { ...r.editorial, socialImageUrl: assets.find(a => a.filename === `${r.slug}-1080x1080.png`)!.url } }));
const mediaPayload = assets.map(a => ({ id: randomUUID(), url: a.url, pathname: a.pathname, filename: a.filename, alt: a.alt }));
await sql.transaction([
	sql`insert into categories (name, name_en, slug) values ('Marketing con IA', 'AI marketing', 'marketing-con-ia') on conflict (slug) do nothing`,
	sql`insert into tags (name, name_en, slug) select x.name, x.name_en, x.slug from jsonb_to_recordset(${JSON.stringify(tagRows)}::jsonb) as x(name text, name_en text, slug text) on conflict (slug) do nothing`,
	sql`insert into media (id,url,pathname,filename,mime_type,alt) select x.id,x.url,x.pathname,x.filename,'image/png',x.alt from jsonb_to_recordset(${JSON.stringify(mediaPayload)}::jsonb) as x(id uuid,url text,pathname text,filename text,alt text)`,
	sql`insert into posts (id,author_id,locale,translation_group_id,slug,title,excerpt,markdown,status,seo_title,seo_description,cover_url,cover_alt,category_id,editorial,published_at) select x.id,${admins[0].id}::uuid,x.locale::content_locale,x."translationGroupId",x.slug,x.title,x.excerpt,x.markdown,'draft',x."seoTitle",x."seoDescription",x."coverUrl",x."coverAlt",(select id from categories where slug='marketing-con-ia'),x.editorial,null from jsonb_to_recordset(${JSON.stringify(payload)}::jsonb) as x(id uuid,locale text,"translationGroupId" uuid,slug text,title text,excerpt text,markdown text,"seoTitle" text,"seoDescription" text,"coverUrl" text,"coverAlt" text,editorial jsonb)`,
	sql`insert into post_tags (post_id,tag_id) select x.id,t.id from jsonb_to_recordset(${JSON.stringify(payload)}::jsonb) as x(id uuid,"tagSlug" text) join tags t on t.slug=x."tagSlug"`,
]);
const saved = await sql`select id,locale,slug,status,translation_group_id,cover_url,published_at from posts where editorial->>'sourceBatch'=${batch} order by locale,slug`;
const after = await sql`select id, md5(row_to_json(posts)::text) as hash from posts where not (editorial @> ${JSON.stringify({ sourceBatch: batch })}::jsonb) or editorial is null order by id`;
if (JSON.stringify(before) !== JSON.stringify(after) || saved.length !== 10 || saved.some(p => p.status !== 'draft' || p.published_at)) throw new Error('Post-import verification failed; inspect manifest.');
await writeFile(path.join(out, 'imported.json'), JSON.stringify({ saved, assets: assets.map(({ bytes, ...a }) => a), source: rows.map(r => ({ file: r.editorial.sourceFile, sha256: r.sourceSha256 })) }, null, 2));
console.log(JSON.stringify({ saved, oldPostsUnchanged: true }, null, 2));
