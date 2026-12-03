---
title: "後端工程師 macOS 軟體安裝與系統設定筆記"
description: "從 Windows 換到 macOS 的後端工程師，整理在 macOS 上建置開發環境的軟體安裝、系統設定，以及從舊電腦搬移 SSH Key、alias 的筆記。"
pubDate: 2025-06-04
category: bread
tags: [macOS, 開發環境, Homebrew]
originalUrl: https://medium.com/@smalloneeeee/%E7%92%B0%E5%A2%83%E5%BB%BA%E7%BD%AE-macos-e8c583515ce8
---

過去我一直都在 Windows 上開發，最近因為工作需要換到 macOS，從介面外觀、系統設定到鍵盤操作，都跟以前習慣的很不一樣。

這篇是我在 macOS 上建置開發環境的筆記，之後也會隨著使用持續更新！

## 究竟有多小白呢 ？

#新人日記 #第一天就社死

剛報到，同事說：「你先把開發環境建好吧！」

結果我第一句話是：「**請問電腦在哪？**」

他一臉震驚地指著桌上的小盒子：「這就是電腦啊，不然你以為是什麼？」

我：「……呃，我以為是 Mac 的什麼轉接器之類的東西 😥」

他：「這是 Mac Mini 啊，你應該知道怎麼開機吧？」

我：「知道知道 😆（其實完全不知道，還在找按鈕）」

![](./img-01.png)

開機後遇到的第一個難題就是：**我要怎麼打字！？**

不知道該怎麼切換輸入法，而且我拿到的是 Windows 鍵盤，偏偏鍵位又是蘋果的邏輯，根本分不清楚 Command 跟 Control，整個就是亂按一通 😆\
所以就趁這個機會，簡單紀錄一下我新學到的快捷鍵們！

## 常用快速鍵對照表（macOS vs Windows）

| 功能 | macOS | Windows |
| --- | --- | --- |
| 切換輸入法 | <kbd>Caps Lock</kbd> | <kbd>Shift</kbd> |
| 複製 | <kbd>⌘ Command</kbd> + <kbd>C</kbd> | <kbd>Ctrl</kbd> + <kbd>C</kbd> |
| 貼上 | <kbd>⌘ Command</kbd> + <kbd>V</kbd> | <kbd>Ctrl</kbd> + <kbd>V</kbd> |
| 鎖定螢幕 | <kbd>⌃ Control</kbd> + <kbd>⌘ Command</kbd> + <kbd>Q</kbd> | <kbd>⊞ Win</kbd> + <kbd>L</kbd> |
| 截圖 | <kbd>⌃ Control</kbd> + <kbd>⌘ Command</kbd> + <kbd>⇧ Shift</kbd> + <kbd>4</kbd> | <kbd>PrtScn</kbd> |
| 重新整理頁面 | <kbd>⌘ Command</kbd> + <kbd>R</kbd> | <kbd>F5</kbd> |

如果學到新的，我會來補上的 🙌

## 使用習慣設定調整

熱鍵都學會了，終於可以估狗查資料啦 ～\
結果滑鼠滾輪一滾上去，頁面竟然往下跑！？

### 滑鼠滾輪方向相反

開啟「系統偏好設定」→「滑鼠」，取消勾選「自然捲動」選項。

![](./img-02.png)

<!-- TODO：補上設定步驟和截圖後，把這個標題移出註解
### Finder 顯示家目錄
-->

## 常用軟體推薦與安裝

我主要想以 Docker 為主要開發環境，Mac 本機只安裝開發工具、編輯器與日常會用到的軟體。

### 一、安裝套件管理工具 Homebrew

首先安裝 Mac 上最重要的安裝工具：[**Homebrew**](https://brew.sh/zh-tw/)。\
裝好之後，後續基本上所有工具都可以靠它來安裝。

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

<!-- 截圖：Homebrew 安裝過程（原 HackMD 圖 Sk1oe-7lZg、HJBpxbXl-l、r1VCxWXx-x） -->

安裝完成後，終端機最後會出現「Next steps」，提示要把 Homebrew 加進**環境變數**，照著畫面上的指令貼上執行，之後才能直接使用 `brew` 指令。

<!-- 截圖：環境變數設定（原 HackMD 圖 r1c7mb7l-l） -->

### 二、安裝常用開發工具與軟體

有了 Homebrew 之後，大部分軟體只要一行 `brew install --cask 軟體名稱` 就能裝好，不用再一個個去官網下載。

#### 瀏覽器

- **Google Chrome**\
    到[官網](https://support.google.com/chrome/answer/95346?hl=zh-Hant)下載 `googlechrome.dmg`，打開後把 Chrome 拖曳到「應用程式」資料夾，應用程式裡就會出現 Chrome 了。

<!-- 截圖：把 Chrome 拖進應用程式（原 HackMD 圖 Bk_eeW7lWl、H1G7x-XlZx） -->

#### 編輯器 IDE

- **Visual Studio Code (VSCode)**：平常最主要的編輯器

    ```bash
    brew install --cask visual-studio-code
    ```

- **PHPStorm**：需要付費的編輯器\
    在 Laravel 專案非常強大，魔術方法、Eloquent、Route 等都有完整支援，跳轉與補全很方便，但因為我還不習慣快捷鍵，操作上還是滿卡。\
    目前只用來跳轉查看一些比較底層的功能。
- **Sublime Text**：輕量文字編輯器\
    同事推薦使用，偶爾會拿來快速開純文字檔案或編輯一些小 config 檔，但其實 VSCode 就可以做到，所以較少使用。

<!-- 截圖：VSCode 安裝（原 HackMD 圖 SJWYVZQgbe、BJlqE-7x-l） -->

#### 終端機 Terminal

- **iTerm2**：**取代**內建 Terminal\
    目前覺得 Copy-on-Select 選取即複製這點非常棒，原生是沒有支援的。

    ```bash
    brew install --cask iterm2
    ```

- **Warp**：新一代終端機\
    內建自然語言指令 + AI 輔助，朋友大推。不過目前我還在適應，使用上還是有點卡卡。

<!-- 截圖：iTerm2 安裝（原 HackMD 圖 BywFdWmx-x） -->

> 💡 建議再裝 [**Oh My Zsh**](https://ohmyz.sh/)\
> 除了可以換主題之外，預設就會啟用 `compinit`，按 <kbd>Tab</kbd> 就能自動補全指令和路徑。
>
> ```bash
> sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
> ```

#### Docker 環境管理

- **Docker Desktop**\
    整個後端開發環境都會跑在 Docker 裡面，一開始用的是官方的 Docker Desktop，後來換成下面的 OrbStack。
- **OrbStack**：Docker Desktop 的替代品，**大推！**\
    至少有三個人推薦，實際用了之後，真的可以從 Docker Desktop 無痛轉移，而且不像 Docker Desktop 那麼卡頓。

    ```bash
    brew install --cask orbstack
    ```

<!-- 截圖：OrbStack 安裝（原 HackMD 圖 ryAvGMXxbl） -->

#### 版本控管工具

- **Git**\
    Mac 其實已經內建 Apple 版的 Git，是跟著 Command Line Tools for Xcode 一起安裝的，可以先用 `git --version` 確認：

    ```bash
    git --version
    # 我的是 git version 2.39.5
    ```

<!-- 截圖：git --version（原 HackMD 圖 S1QA5bQxWx） -->

#### 開發日常輔助工具

- **Postman**：API 測試好幫手，幾乎每天都會開。

    ```bash
    brew install --cask postman
    ```

- **Raycast**：主管大推的搜尋工具\
    取代 Spotlight 的超強生產力工具，支援各種 plugin、workflow，提升日常操作效率。
- **Slack**：公司內部主要通訊軟體。

    ```bash
    brew install --cask slack
    ```

- **ChatGPT Desktop App**：平常會拿來問各種問題。
- **Claude Desktop App**\
    Claude 在處理文件分析、API 文件整理上有時候比 ChatGPT 還好用，兩個軟體我會搭配使用。

<!-- 截圖：Slack 安裝（原 HackMD 圖 rJbX6bQlWe） -->

如果想一次裝好，也可以把軟體名稱接在同一行：

```bash
brew install --cask visual-studio-code iterm2 orbstack postman slack
```

## 從舊電腦搬移設定

換新電腦時，除了重新安裝軟體，舊電腦上的一些設定也要搬過來，才能無縫接著開發。

### SSH Key

用 `rsync` 直接把舊電腦的 `~/.ssh` 整個資料夾複製過來，包含金鑰、`config` 和 `known_hosts`：

```bash
# 在新電腦執行：從舊電腦把 ~/.ssh/ 複製到新電腦的 ~/.ssh/
rsync -av 舊電腦帳號@舊電腦IP:.ssh/ ~/.ssh/
```

第一次連線會詢問是否信任舊電腦，輸入 `yes`，再輸入舊電腦的密碼就會開始傳輸：

```text
Are you sure you want to continue connecting (yes/no/[fingerprint])? yes
Password:
Transfer starting: 6 files
./config
./id_ed25519
./id_ed25519.pub
./known_hosts
./known_hosts.old
```

複製完成後確認一下檔案和權限：

```bash
ls -la ~/.ssh
```

```text
-rw-------   config
-rw-------   id_ed25519             ← 私鑰：只有自己能讀寫
-rw-r--r--   id_ed25519.pub         ← 公鑰：可以公開
-rw-------   known_hosts
-rw-------   known_hosts.old
```

> ⚠️ 私鑰 `id_ed25519` 的權限一定要是 `600`（`-rw-------`），權限太寬鬆的話 SSH 會拒絕使用這把金鑰。\
> 權限跑掉的話可以用 `chmod 600 ~/.ssh/id_ed25519` 修正。

如果是第一次建立 SSH Key，可以參考這篇：[macOS 上建立 SSH Key 並設定 SSH Alias](/sabina_blog/posts/macos-ssh-key-alias/)

### 指令別名 alias

每天都要進 Docker 容器下指令，把常用的長指令設成別名會方便很多。打開 zsh 的設定檔：

```bash
vim ~/.zshrc
```

加入別名設定（專案名稱換成自己的）：

```bash
# 別名設定：直接進入指定容器的專案目錄
alias php82-exec='docker exec -it -w /var/project/my-api php82 bash'
alias php74-admin='docker exec -it -w /var/project/my-admin php74 bash'
```

存檔後重新載入設定，就可以直接輸入 `php82-exec` 進入容器了：

```bash
source ~/.zshrc
```

<!-- TODO：補上這幾項的做法後，把標題移出註解
### 其他要搬的東西
- 專案程式碼
- Docker 設定
- 複製舊電腦的 /etc/hosts
-->

如果你有覺得好用的工具或軟體，歡迎在留言分享給我，互相交流！\
工具安裝差不多告一段落，接下來就可以進入開發環境的設定階段了。
