// 網站的全域設定，改這裡就會套用到整個網站。

export const SITE_TITLE = '莎賓娜學習總匯三明治';
export const SITE_DESCRIPTION = '現在不會 != 以後不會。莎賓娜的技術筆記、好物分享和生活紀錄。';
export const AUTHOR = 'Sabina';

// 首頁、專欄頁、標籤頁每頁顯示幾篇文章（卡片 3 欄，建議用 3 的倍數）
export const PAGE_SIZE = 12;

// 專欄（分類）：用三明治的食材命名。
// key 會出現在網址（/category/bread/），文章開頭的 category 填 key。
// 想新增專欄：在這裡加一筆，並在 src/content.config.ts 的 category 也加上同一個 key。
// en、zh 是三明治名稱；label 是直白說明內容，顯示在選單上，讓讀者一眼看出放什麼。
// color 是專欄代表色（標籤、縮圖底色），深色模式會自動調亮。
export const CATEGORIES = {
	bread: {
		en: 'The Bread',
		zh: '吐司基底',
		label: '技術筆記',
		icon: '🍞',
		color: '#C68B59',
		// 自動標題卡和封面轉色用（scripts/recolor-covers.mjs 也要同步）
		paper: '#F4E8D6',
		ink: '#6E4828',
		desc: 'Sabina 的技術學習筆記，教學相長，歡迎留言指正！',
	},
	fillings: {
		en: 'Juicy Fillings',
		zh: '豐富內餡',
		label: '開箱與工具',
		icon: '🥬',
		color: '#7A9D54',
		// 自動標題卡和封面轉色用（scripts/recolor-covers.mjs 也要同步）
		paper: '#E7EEDC',
		ink: '#3E5828',
		desc: '好物開箱、工具和 App 介紹、書單與讀書心得、快速上手的懶人包。',
	},
	sauce: {
		en: 'Secret Sauce',
		zh: '獨門醬汁',
		label: '生活隨筆',
		icon: '🍅',
		color: '#D9534F',
		// 自動標題卡和封面轉色用（scripts/recolor-covers.mjs 也要同步）
		paper: '#F7E2DE',
		ink: '#8C2824',
		desc: '生活日常、活動心得、開發心得、失敗經驗談和私房感悟。',
	},
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export const SOCIAL_LINKS = [
	{ label: 'GitHub', href: 'https://github.com/madaneruneru' },
	{ label: 'Medium', href: 'https://medium.com/@smalloneeeee' },
	{ label: 'iThome 鐵人賽', href: 'https://ithelp.ithome.com.tw/users/20112438/ironman/2106' },
];

// 留言（giscus）：到 https://giscus.app 依步驟產生設定後填入，留空就不顯示留言區。
export const GISCUS = {
	repo: 'madaneruneru/sabina_blog',
	repoId: 'R_kgDOKY27Bw',
	category: '',
	categoryId: '',
};

// 文章結尾的「主廚的話」：只在 categories 列出的專欄出現，文字改這裡就會套用到所有文章。
// 單篇文章不想顯示的話，在文章開頭加 signoff: false。
export const SIGNOFF = {
	categories: ['bread'] as CategoryKey[],
	lines: [
		'Hello ~ 這裡是 Sabina 的學習筆記！',
		'我始終相信教學助長，卻也害怕誤人子弟！',
		'若我的筆記幸運的對你有幫助，請大方留言與我分享！',
		'若是發現筆記內容的錯誤，也請留言提醒我，我會盡快修正！',
		'謝謝大家的閱讀！',
	],
};
