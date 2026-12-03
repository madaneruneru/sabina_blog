// 從去背的三明治圖（src/assets/brand/sandwich.png）產生網站用的頭像和圖示。
// 用法：node scripts/build-avatar.mjs
import sharp from 'sharp';

const SRC = 'src/assets/brand/sandwich.png';
const CREAM = '#faf7f2';

// 首頁大頭貼、社群分享預設圖：米白底，三明治置中（裁成圓形後不會切到角）
const art = await sharp(SRC).resize(330, 330).toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: CREAM } })
	.composite([{ input: art, left: 91, top: 96 }])
	.jpeg({ quality: 92 })
	.toFile('src/assets/brand/avatar.jpg');

// 頁首 logo（顯示 34px，輸出 2～3 倍給高解析螢幕）
await sharp(SRC).resize(102, 102).png({ compressionLevel: 9 }).toFile('public/logo.png');
// 瀏覽器分頁圖示
await sharp(SRC).resize(64, 64).png({ compressionLevel: 9 }).toFile('public/favicon.png');
// iPhone 加到主畫面的圖示：iOS 不支援透明，用米白底
const touch = await sharp(SRC).resize(150, 150).toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: CREAM } })
	.composite([{ input: touch, left: 15, top: 15 }])
	.png()
	.toFile('public/apple-touch-icon.png');

console.log('done');
