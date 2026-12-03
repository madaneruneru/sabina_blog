# 莎賓娜學習總匯三明治

莎賓娜的個人部落格，三明治主題：技術筆記、好物分享和生活紀錄。用 [Astro](https://docs.astro.build/) 建置，部署在 GitHub Pages：
https://madaneruneru.github.io/sabina_blog/

## 本機開發

需要 Node.js 22.23.4 以上。

```bash
npm install
npm run dev      # http://localhost:4321/sabina_blog/
npm run build    # 輸出到 dist/
npm run preview  # 預覽建置結果
```

## 寫新文章

1. 從 `templates/` 複製一份範本（技術筆記、開箱文、閱讀日記、隨筆心得）到 `src/content/blog/`。
2. 檔名就是網址，例如 `src/content/blog/kindle-review.md` → `/sabina_blog/posts/kindle-review/`。
3. 有圖片的文章建議用資料夾：

   ```
   src/content/blog/kindle-review/
   ├── index.md
   ├── cover.jpg
   └── photo-1.jpg
   ```

   文章裡用 `cover: ./cover.jpg`、`![說明](./photo-1.jpg)`，建置時會自動壓縮成 WebP。
   想加圖說，在圖片下一行寫 `_圖說文字_`（同一段，不要空行），會置中顯示成小字說明。
4. 寫完把 `draft: true` 拿掉才會發布（草稿只在 `npm run dev` 看得到）。

### 文章要放哪個專欄？

先問自己：**這篇文章的主角是什麼？**

| 專欄 | `category` | 主角 | 讀者看完會得到 |
| --- | --- | --- | --- |
| 🍞 技術筆記 The Bread | `bread` | **知識**：學到的技術觀念 | 「我學會了」 |
| 🥬 開箱與工具 Juicy Fillings | `fillings` | **東西**：產品、工具、App、書 | 「我知道這值不值得用、怎麼用」 |
| 🍅 生活隨筆 Secret Sauce | `sauce` | **我**：經歷、活動、感受 | 「我知道 Sabina 經歷了什麼、怎麼想」 |

常見例子：

| 想寫的內容 | 放哪 | 例外 |
| --- | --- | --- |
| 技術教學、觀念整理、鐵人賽系列 | `bread` | |
| 開箱螢幕、耳機等產品 | `fillings` | |
| 工具或 App 研究（例如 ManyChat） | `fillings` | 寫到串 API、Webhook 等技術細節 → `bread`；重點是過程和心情 → `sauce` |
| 讀書心得 | `fillings` | 技術書的重點筆記 → `bread`；純粹的讀後感悟 → `sauce` |
| 技術演講、研討會的活動心得 | `sauce` | 整篇幾乎都是演講內容的技術筆記 → `bread` |
| 開發產品的心得、專案回顧 | `sauce` | 技術選型、架構、解法 → `bread`；介紹做出來的產品 → `fillings` |
| 生活日常、咖啡廳、隨手拍 | `sauce` | |

**標題不用加 `[Database]`、`【開箱】` 這類前綴**，文章卡片上已經有彩色的專欄標籤了。

**專欄只能選一個，標籤可以很多個。** 固定用這幾個標籤，同類文章不管在哪個專欄都能一起找到：

- `讀書心得`：所有讀書相關
- `活動心得`：演講、研討會、培訓
- `開發心得`、`Side Project`：自己做的產品和專案
- `開箱`：產品開箱

### 文章開頭欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `title` | ✔ | 標題 |
| `pubDate` | ✔ | 發布日期，例如 `2026-12-03` |
| `category` | ✔ | 專欄，擇一：`bread`（技術筆記 The Bread）、`fillings`（開箱與工具 Juicy Fillings）、`sauce`（生活隨筆 Secret Sauce）。不知道放哪請看上面「文章要放哪個專欄？」 |
| `description` | | 列表和分享預覽的摘要 |
| `tags` | | 標籤陣列，例如 `[開箱, 3C]` |
| `cover` | | 封面圖相對路徑。沒填的話首頁卡片會自動產生標題卡 |
| `card` | | 自訂自動標題卡的文字：`title`（中間大字）、`label`（上方小字）、`tag`（左下角 #標籤），都可以只填想改的。`title` 想換行就用 `title: \|-` 多行寫法，每行會自動縮小到放得下 |
| `updatedDate` | | 更新日期 |
| `series`、`seriesOrder` | | 系列文名稱與順序，會出現系列目錄和上一篇／下一篇 |
| `originalUrl` | | 從 Medium／iThome 搬來的文章填原文網址 |
| `draft` | | `true` 為草稿 |
| `signoff` | | 文章結尾的「主廚的話」。The Bread 的文章預設會顯示，填 `false` 可關掉；其他專欄填 `true` 可打開。文字在 `src/consts.ts` 的 `SIGNOFF` |

### 程式碼區塊

每個程式碼區塊都會自動加上複製按鈕。另外可以在語言後面加參數：

````md
```js title="stack.js" {2-3} showLineNumbers
const a = 1;
const b = 2; // 第 2～3 行會被標示
const c = 3;
```
````

- `title="檔名"`：顯示檔名標題（`bash`／`sh` 會顯示成終端機樣式）
- `{2-3}`：標示行，可以寫 `{1,4-6}`
- `showLineNumbers`：顯示行號

鍵盤快捷鍵用 `<kbd>` 包起來，會顯示成鍵帽樣式：`<kbd>⌘ Command</kbd> + <kbd>C</kbd>`。按鍵符號統一用 `⌘ Command`、`⌃ Control`、`⇧ Shift`、`⌥ Option`、`⊞ Win`。

### 自動產生的部分

- **目錄**：h2、h3 加起來有 3 個以上就會出現。寬螢幕在右側，手機在文章開頭。
- **閱讀時間**：依字數自動估算。
- **標題錨點**：滑過標題會出現 `#`，點了就能複製該段落的連結。
- **文章卡片的標題卡**：沒設 `cover` 的文章，首頁卡片會自動產生標題卡（專欄色紙底＋標題＋第一個標籤），不用另外做封面圖。有實拍照片（開箱等）再放 `cover`。
- **Canva 封面轉色**：想用 Canva 做的灰色標題卡當封面時，放好 `cover` 後執行 `node scripts/recolor-covers.mjs <文章資料夾名稱>`，會轉成專欄代表色，和自動標題卡同一風格。原圖備份在 `assets-src/original-covers/`。

## 搜尋

用 [Pagefind](https://pagefind.app/)，索引在 `npm run build` 時產生，所以 `npm run dev` 底下搜尋不到東西。要測搜尋請用：

```bash
npm run build
npm run preview
```

## 網址結構

| 頁面 | 網址 |
| --- | --- |
| 首頁（全部文章，分頁） | `/sabina_blog/`、`/sabina_blog/2/` |
| 文章 | `/sabina_blog/posts/<檔名>/` |
| 專欄 | `/sabina_blog/category/bread/`、`fillings/`、`sauce/` |
| 關於（Chef Sabina） | `/sabina_blog/about/` |
| 標籤 | `/sabina_blog/tags/`、`/sabina_blog/tags/<標籤>/` |
| 搜尋 | `/sabina_blog/search/`（可帶 `?q=關鍵字`） |
| RSS | `/sabina_blog/rss.xml` |

## 設定

- 網站名稱、專欄（名稱、圖示、代表色、說明）、社群連結、每頁篇數：`src/consts.ts`
- 配色：`src/styles/global.css` 開頭（奶油白、焦糖棕、番茄紅；淺色／深色各一組）
- 新增專欄：`src/consts.ts` 的 `CATEGORIES` 和 `src/content.config.ts` 的 `category` 都要加
- 頭像與 logo：原始檔是 `src/assets/brand/sandwich.png`（去背的三明治）。換圖後執行 `node scripts/build-avatar.mjs`，會重新產生關於主廚頁的大頭貼和社群分享預設圖 `src/assets/brand/avatar.jpg`、頁首 `public/logo.png`、分頁圖示 `favicon.png` 和 `apple-touch-icon.png`
- 含文字的完整 logo（目前網站沒用到，可用於社群封面等）：`src/assets/brand/logo-full-dark.png`（米色字，放深色背景）、`logo-full-light.png`（棕色字，放淺色背景）
- 留言（giscus）：到 https://giscus.app 產生設定，填入 `src/consts.ts` 的 `GISCUS`

## 部署

網站：https://madaneruneru.github.io/sabina_blog/

push 到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並部署，大約 1～2 分鐘後上線。
部署進度可以到 GitHub repo 的 **Actions** 分頁查看。

### 發文流程

1. 從 `templates/` 複製範本，建立 `src/content/blog/文章網址/index.md`，圖片放在同一個資料夾
2. `npm run dev`，在 http://localhost:4321/sabina_blog/ 預覽
3. 寫好後刪掉 `draft: true`（有這行的文章不會出現在正式網站）
4. 確認建置沒問題：`npm run build`
5. 送出：

   ```bash
   git add -A
   git commit -m "post: 文章標題"
   git push
   ```

### 還沒要公開的草稿

`draft: true` 的文章不會出現在正式網站，但**檔案還是會跟著 push 到 GitHub**（公開 repo 任何人都看得到原始檔）。
不想讓草稿出現在 GitHub 的話，放在只存在本機的分支：

```bash
git switch -c draft/文章名稱     # 開一個草稿分支
git add src/content/blog/文章資料夾
git commit -m "draft: 文章標題"
git switch main                  # 切回 main，草稿檔案會暫時從資料夾消失
```

- 繼續寫草稿：`git switch draft/文章名稱`
- 準備發佈：切回 main 後 `git merge draft/文章名稱`，刪掉 `draft: true`，再 commit + push
- **不要** `git push` 草稿分支，它就只會在這台電腦上

目前的草稿分支：`draft/hyperx`（HyperX Cloud III S／IE 100 PRO）
