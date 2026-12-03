---
title: "Carbon:: createFromFormat 月底日期進位問題紀錄"
description: "日期透過 createFromFormat 轉換的結果跟預期的不一樣 !!!"
pubDate: 2025-07-31
category: bread
tags: [PHP, Carbon, 除錯紀錄]
originalUrl: https://medium.com/@smalloneeeee/carbon-createfromformat-%E6%9C%88%E5%BA%95%E6%97%A5%E6%9C%9F%E9%80%B2%E4%BD%8D%E5%95%8F%E9%A1%8C%E7%B4%80%E9%8C%84-fccef473df66
---

日期透過 createFromFormat 轉換的結果跟預期的不一樣 !!!

今天同事發現我之前開發的某個功能測試突然測試沒過，錯誤訊息如下：

```
Failed asserting that actual size 2 matches expected size 1.
```

對應的測試斷言是：

```php
expect($res->data->page->data)->toHaveCount(1);
```

也就是說，預期只會有一筆資料，實際卻回傳了兩筆，導致測試失敗。

## 查找問題

1. 先把當時建立的測試資料列出來：

```
Data 1: start=2024-01-01 00:00:00, end=2024-03-31 00:00:00
Data 2: start=2024-04-01 00:00:00, end=2024-06-30 00:00:00 ← 預期會篩選到的資料
Data 3: start=2024-07-01 00:00:00, end=2024-09-30 00:00:00 ← 意外篩選到的資料
Data 4: start=2025-04-01 00:00:00, end=2025-06-30 23:59:59
```

測試的篩選條件是 $start = '202404'，$end = '202406'，\
印出 **$res->data->page->data** 的內容，發現真的有兩筆資料。\
預期只會取得出 Data 2。但 Data 2 和 Data 3 都被篩選出來了。

2\. 查看實際搜尋的 SQL 語法

```sql
select * from `settle` 
where `end_date` >= '2024-07-31' 
and `start_date` <= '2024-05-01'
order by `created_at` desc 
limit 50 offset 0
```

**篩選的日期完全跟預期的不一樣！！！**

預期條件：

```sql
where start_date >= '2024-04-01' and end_date <= '2024-06-30'
```

錯誤條件：

```sql
where end_date >= '2024-07-31' and start_date <= '2024-05-01'
```

會把 2024–05–01～2024–07–31 資料都撈出來，所有才出現 Data3 的資料。

## 原因分析

轉換 $start 和 $end 的程式碼：

```php
Carbon::createFromFormat('Ym', $start)->startOfMonth()->toDateString();
Carbon::createFromFormat('Ym', $end)->endOfMonth()->toDateString();
```

我原本以為 $start = '202404' 會變成 2024–04–01，\
$end = '202406'會變成 2024–06–30。

但實際上，**Carbon 預設會補上當天的「日」**，也就是：

```php
Carbon::createFromFormat('Ym', '202404')->startOfMonth()->toDateString();

// 今天是 2025–07–31
// 先轉成 2024-04-31 → 日期不存在 → 被自動進位為 2024–05–01

Carbon::createFromFormat('Ym', '202406')->endOfMonth()->toDateString();
// 今天是 2025–07–31
// 先轉成 2024-06-31 → 日期不存在 → 被進位為 2024-07-01 
// → endOfMonth() = 2024-07-31
```

所以實際上 $start 和 $end被轉成了 2024–05–01 和 2024–07–31，查詢範圍整個偏掉。

**最剛好的是，同事在 7/31 執行測試** **，所以剛好觸發「月底進位」這個特例 !!**

## 修改方式

1. 使用 ! 重設未設定的欄位

```php
Carbon::createFromFormat('!Ym', $start)->startOfMonth()->toDateString();
Carbon::createFromFormat('!Ym', $end)->endOfMonth()->toDateString();
```

這樣會把未指定的部分（例如日與時間）**初始化為 1970–01–01 00:00:00**，\
也就是「日 = 1」，不會受到當天日期影響。

> ! 得用法可以參考 php 官方文件

> ! Resets all fields (year, month, day, hour, minute, second, fraction and timezone information) to zero-like values ( 0 for hour, minute, second and fraction, 1 for month and day, 1970 for year and UTC for timezone information)

> [https://www.php.net/manual/en/datetimeimmutable.createfromformat.php](https://www.php.net/manual/en/datetimeimmutable.createfromformat.php)

2\. 手動補上日為 01

```php
Carbon::createFromFormat('Ymd', $start . '01')->startOfMonth()->toDateString();
Carbon::createFromFormat('Ymd', $end . '01')->endOfMonth()->toDateString();
```

## 小結

這次問題是因為我對 Carbon 使用上的不熟悉，不知道 createFromFormat 若有沒設定的日期格式，會自動以今天的日期初始化。

剛好是在 7/31 今天執行時，04/31 被自動變成了 5/1，\
導致整個查詢範圍完全錯誤！！！！

仔細看了一下 [官方文件](https://www.php.net/manual/en/datetimeimmutable.createfromformat.php) 發現是有提到這件事：

> DateTimeImmutable::createFromFormat\
> All fields are initialised with the current date/time.

然後我解決完以後，好奇有沒有其他人遇到 Carbon 類似問題，\
是有的 :

[PHP: 使用createFromFormat時的注意事項](https://cyublog.com/articles/php-zh/zh-php-createfromformat/#google_vignette)

總之，簡單記錄一下今天除錯的過程，之後使用可以多參考 [Carbon 的官方文件](https://carbon.nesbot.com/docs/)。
