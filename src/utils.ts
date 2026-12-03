import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 加上網站的 base 路徑（/sabina_blog/），站內連結都用這個。 */
export function url(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const clean = path.replace(/^\//, '');
	if (!clean) return `${base}/`;
	const withSlash = /\.[a-z0-9]+$/i.test(clean) || clean.endsWith('/') ? clean : `${clean}/`;
	return `${base}/${withSlash}`;
}

export const postUrl = (post: Post) => url(`posts/${post.id}`);
export const tagUrl = (tag: string) => url(`tags/${encodeURIComponent(tag)}`);
export const categoryUrl = (key: string) => url(`category/${key}`);

/** 取得所有已發布文章，新的在前。草稿只在開發模式顯示。 */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 每個標籤和它的文章數，依文章數排序。 */
export function countTags(posts: Post[]): [string, number][] {
	const counts = new Map<string, number>();
	for (const p of posts) for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
	return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hant'));
}

/**
 * 預估閱讀時間（分鐘）。中文以每分鐘 400 字、英文以每分鐘 200 字估算，
 * 程式碼區塊以行數估算（每 10 行算 1 分鐘）。
 */
export function readingMinutes(body = ''): number {
	let codeLines = 0;
	const text = body
		.replace(/```[\s\S]*?```/g, (block) => {
			codeLines += block.split('\n').length - 2;
			return '';
		})
		.replace(/!\[[^\]]*]\([^)]*\)/g, '') // 圖片
		.replace(/\]\([^)]*\)/g, ']') // 連結網址
		.replace(/<[^>]+>/g, '');
	const cjk = (text.match(/[㐀-鿿豈-﫿]/g) ?? []).length;
	const words = (text.replace(/[㐀-鿿豈-﫿]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
	return Math.max(1, Math.round(cjk / 400 + words / 200 + codeLines / 10));
}

/** 閱讀時間的三明治標籤：3 mins bite · 一口吃完 */
export function biteLabel(minutes: number): string {
	const size = minutes <= 3 ? '一口吃完' : minutes <= 8 ? '剛好一份' : '慢慢享用';
	return `${minutes} min${minutes > 1 ? 's' : ''} bite · ${size}`;
}
