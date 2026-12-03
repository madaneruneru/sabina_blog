// @ts-check
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import expressiveCode from 'astro-expressive-code';
import { defineConfig } from 'astro/config';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages 網址：https://madaneruneru.github.io/sabina_blog/
	site: 'https://madaneruneru.github.io',
	base: '/sabina_blog',
	trailingSlash: 'always',
	integrations: [
		// 程式碼區塊：複製按鈕、檔名標題（```js title="a.js"）、行標示（{2-4}）、行號（showLineNumbers）
		// 必須放在 mdx() 前面
		expressiveCode({
			// 跟著網站的深色／淺色模式切換（<html data-theme="...">）
			themes: ['github-light', 'github-dark'],
			themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
			useDarkModeMediaQuery: false,
			plugins: [pluginLineNumbers()],
			defaultProps: { showLineNumbers: false },
			styleOverrides: {
				borderRadius: '8px',
				// 淺色模式的程式碼底色配合紙張底色（深色模式維持原主題）
				codeBackground: ({ theme }) => (theme.type === 'dark' ? theme.bg : '#fffdf9'),
				codeFontSize: '0.85rem',
				uiFontSize: '0.8rem',
			},
		}),
		mdx(),
		sitemap(),
	],
	markdown: {
		rehypePlugins: [
			// 先產生標題 id，再在標題後面加上 # 錨點連結
			rehypeHeadingIds,
			[
				rehypeAutolinkHeadings,
				{
					behavior: 'append',
					properties: { className: ['anchor'], ariaHidden: 'true', tabIndex: -1, dataPagefindIgnore: '' },
					content: { type: 'text', value: '#' },
					test: ['h2', 'h3', 'h4'],
				},
			],
		],
	},
});
