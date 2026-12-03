import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// 讀取 src/content/blog/ 底下的 Markdown / MDX，子資料夾也可以
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// 檢查每篇文章開頭的欄位，有缺或格式錯會在建置時直接報錯
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().default(''),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// 封面圖：放在文章旁邊，例如 cover: ./kindle/cover.jpg
			cover: image().optional(),
			category: z.enum(['bread', 'fillings', 'sauce']),
			tags: z.array(z.string()).default([]),
			// 系列文，例如 iThome 鐵人賽
			series: z.string().optional(),
			seriesOrder: z.number().optional(),
			// false：這篇不顯示結尾的「主廚的話」（預設依專欄決定，見 src/consts.ts 的 SIGNOFF）
			signoff: z.boolean().optional(),
			// 首頁自動標題卡的文字（沒有 cover 時才用得到），不寫就用標題和第一個標籤
			card: z
				.object({
					title: z.string().optional(), // 中間的大字
					label: z.string().optional(), // 上方小字
					tag: z.string().optional(), // 左下角 #標籤
				})
				.optional(),
			// 從其他平台搬過來的文章，填原文網址
			originalUrl: z.string().url().optional(),
			// true 的文章只在本機 npm run dev 看得到，不會發布
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
