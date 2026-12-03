// 把 Canva 灰色標題卡轉成專欄代表色（雙色調 duotone）
// 原圖備份在 assets-src/original-covers/<slug>.png，重跑時一律從備份轉，不會越轉越糊
// 用法：node scripts/recolor-covers.mjs <slug> [slug...]
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// 和 src/consts.ts 的 CATEGORIES.*.paper / ink 保持一致
const PALETTE = {
	bread: { paper: '#F4E8D6', ink: '#6E4828' },
	fillings: { paper: '#E7EEDC', ink: '#3E5828' },
	sauce: { paper: '#F7E2DE', ink: '#8C2824' },
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const BLOG = 'src/content/blog';
const BACKUP = 'assets-src/original-covers';
fs.mkdirSync(BACKUP, { recursive: true });

for (const slug of process.argv.slice(2)) {
	const md = fs.readFileSync(path.join(BLOG, slug, 'index.md'), 'utf8');
	const category = md.match(/^category:\s*(\w+)/m)[1];
	const coverName = md.match(/^cover:\s*\.\/(\S+)/m)[1];
	const coverPath = path.join(BLOG, slug, coverName);
	const backup = path.join(BACKUP, `${slug}${path.extname(coverName)}`);
	if (!fs.existsSync(backup)) fs.copyFileSync(coverPath, backup);

	const { data, info } = await sharp(backup).greyscale().raw().toBuffer({ resolveWithObject: true });
	// 用百分位數找「文字色」和「底色」，避免少數極亮/極暗像素影響
	const sorted = Uint8Array.from(data).sort();
	const lo = sorted[Math.floor(sorted.length * 0.01)];
	const hi = sorted[Math.floor(sorted.length * 0.6)]; // 底色占大部分面積
	const paper = hex(PALETTE[category].paper);
	const ink = hex(PALETTE[category].ink);
	const out = Buffer.alloc(info.width * info.height * 3);
	for (let i = 0; i < data.length; i++) {
		const t = Math.min(1, Math.max(0, (data[i] - lo) / (hi - lo || 1)));
		for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(ink[c] + (paper[c] - ink[c]) * t);
	}
	// 轉好的圖換新檔名（cover-<專欄>.png），網址跟著變，瀏覽器才不會一直顯示快取的舊圖
	const newName = `cover-${category}.png`;
	await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(path.join(BLOG, slug, newName));
	if (newName !== coverName) {
		fs.rmSync(coverPath);
		fs.writeFileSync(path.join(BLOG, slug, 'index.md'), md.replace(/^cover:\s*\.\/\S+/m, `cover: ./${newName}`));
	}
	console.log(`${slug}: ${category} → ${newName} (lo ${lo}, hi ${hi})`);
}
