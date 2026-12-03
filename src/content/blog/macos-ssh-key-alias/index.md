---
title: "macOS 上建立 SSH Key 並設定 SSH Alias"
description: "在上一篇已經建立好需要的開發環境之後，接下來就要開始建立 SSH key 了。"
pubDate: 2025-07-10
category: bread
tags: [macOS, SSH]
originalUrl: https://medium.com/@smalloneeeee/macos-%E4%B8%8A%E5%BB%BA%E7%AB%8B-ssh-key-%E4%B8%A6%E8%A8%AD%E5%AE%9A-ssh-alias-b00151f67eec
---

> 又忘了怎麼設 SSH Key？這次記清楚！

在[上一篇](/sabina_blog/posts/macos-backend-setup/)已經建立好需要的開發環境之後，接下來就要開始建立 SSH key 了。

每次設定新的開發環境，都要做的事情就是建立 SSH key，通常是為了連上 GitHub、GitLab 或公司內部的 Git 伺服器，然後 clone 專案。\
因為建立 SSH Key 的頻率不高，我通常只有在換電腦或轉換工作環境時才會用到，所以每次都會忘記具體步驟。\
這次剛好是我第一次在 macOS 上建立 SSH Key，因此特別記錄下來整個流程，方便未來快速參考。

> 目前公司使用的是 Gitea 作為 Git Server。

## _先檢查電腦是否已有 SSH key_

因為這台 Mac 是前人使用過的電腦，拿到的時候發現沒有重置過，裡面可能已經存在前人建立的 SSH key 了，

所以我先檢查一下是否已經存在 SSH key。

```bash
# 列出 `~/.ssh` 目錄下的所有檔案，通常 SSH key 都會存放在這個目錄
ls -al ~/.ssh
```

如果有建立過 SSH key的話，會看到類似這樣的檔案：

```
id_rsa
id_rsa.pub
id_ed25519
id_ed25519.pub
known_hosts
config
```

如果沒有看到 **id\_rsa** 或 **id\_ed25519** 的檔案，表示這台電腦還沒有建立過 SSH key。

## 刪除現有的 SSH Key

我看到電腦裡面已經有 **id\_ed25519**，代表之前已經有人建立過 SSH key。\
雖然可以沿用，不過我還是想使用自己的資訊重新建立一組新的 SSH key，所以先把現有的 SSH key 刪除。

```bash
# 刪除現有的 SSH Key
rm ~/.ssh/id_*
```

## 建立新的 SSH key

刪掉前人建立的 SSH key 之後，現在要建立新的 SSH key 了。

我之前建立 SSH key 的時候，都是使用 RSA 演算法，但現在建議使用 ED25519 演算法，因為它更安全且效能更好。\
所以這次就使用 ED25519 演算法來建立 SSH key。

```bash
# 建立新的 SSH key
ssh-keygen -t ed25519 -C "sabina@example.com"

# 建立一個新的 SSH key 儲存在 `~/.ssh/id_ed25519`
# -t ed25519 : 指定使用 ED25519 演算法
# -C "sabina@example.com" : 註解，通常會設定成自己的 email。
```

執行這個指令後，會提示要輸入檔案名稱和密碼，\
我使用預設檔名，也沒有設定密碼，所以可以直接按 Enter 鍵跳過。

## 複製 SSH 公鑰

建立好 SSH key 之後，我需要將 SSH 公鑰加入到 Gitea 的設定中，才能透過 SSH 連線到 Gitea。

```bash
# 複製 SSH 公鑰到剪貼簿
pbcopy < ~/.ssh/id_ed25519.pub
```

公鑰大概長這樣:

```
sh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEY+wYXoJ6KjndP3x2dQ1F8gZp0a9kIbV+m2L3Cabc123 sabina@example.com

# ssh-ed25519：加密演算法
# 後面一大串：公鑰內容
# sabina@example.com：註解，辨識是誰的 SSH key
```

## 建立 SSH Alias

每次要連線到 Gitea 時，都需要輸入完整的主機資訊，不好記又很長很麻煩

```bash
ssh git@gitea.example.com:/home/web/repo.git
```

所以我們可以建立一個別名，以後連線只要輸入別名，不用每次都打完整的主機資訊

```bash
ssh gitea_repo
```

- 建立 SSH 設定檔

```bash
touch ~/.ssh/config
```

- 編輯 **~/.ssh/config** 檔案

```bash
vim ~/.ssh/config
```

- 設定別名

```ssh-config
# gitea server
Host gitea_repo
HostName gitea.example.com
User git
IdentityFile ~/.ssh/id_ed25519
Port 22
```

- 連線到 Gitea

```bash
ssh gitea_repo
```

這樣我之後就可以透過別名 **gitea\_repo** 連線到 Gitea 了。

這篇記錄了在 macOS 上建立 SSH key 的完整流程，若未來我要換新電腦或建新環境，依照這篇筆記操作，就能快速完成 SSH 設定。
