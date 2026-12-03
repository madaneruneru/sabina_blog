---
title: "合併查詢 JOIN"
description: "關聯式資料庫中，正規化後的資料表，被拆分為多個關聯資料表。 透過關聯欄位合併多張資料表進行查詢，稱為「合併查詢」。"
pubDate: 2023-07-25
category: bread
card:
  label: SQL
  title: 合併查詢 JOIN
  tag: Database
tags: [Database, SQL]
originalUrl: https://medium.com/madaneruneru/database-sql-%E5%90%88%E4%BD%B5%E6%9F%A5%E8%A9%A2-join-8df4e30278d7
---

### 同時查詢多張資料表的資料

關聯式資料庫中，[正規化](/sabina_blog/posts/database-normalization/)後的資料表，被拆分為多個關聯資料表。\
透過關聯欄位合併多張資料表進行查詢，稱為「合併查詢」。

## 情境 :

電商系統的訂單資料，經過正規化後，設計為 訂單資料表 (order) 和 使用者資料表 (user) 兩張關聯資料表 :

```
訂單資料表 order
order_id | user_id | product | price
---------|---------|---------|-------
1        | P0001   | 環保杯   | 500
2        | P0002   | 電影票   | 100
3        | P0001   | 環保杯   | 500
4        |         | 電影票   | 100

使用者資料表 user
user_id |  name  | phone
--------|--------|-----------
P0001   | Sabina | 0912345678
P0002   | Lana   | 0911111111
P0003   | Chien  | 0988888888
```

## JOIN 常見類型 :

### 1\. INNER JOIN

取得兩個資料表匹配條件的資料列，忽略不匹配的資料列。

![](./img-01.png)

MySQL :

```sql
SELECT * FROM `order`
INNER JOIN `user` ON `user`.`user_id` = `order`.`user_id`;
```

結果 :

```
order_id | user_id | product | price | user_id |  name  | phone
---------|---------|---------|-------|---------|--------|---------
1        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
2        | P0002   | 電影票   | 100   | P0002   | Lana   | 0911111111
3        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
```

### 2\. LEFT JOIN / LEFT OUTER JOIN

取得左邊資料表的所有資料列，右邊資料表若不匹配則設為 NULL。

![](./img-02.png)

MySQL :

```sql
SELECT * FROM `order`
LEFT JOIN `user` ON `user`.`user_id` = `order`.`user_id`;
```

結果 :

```
order_id | user_id | product | price | user_id |  name  | phone
---------|---------|---------|-------|---------|--------|---------
1        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
2        | P0002   | 電影票   | 100   | P0002   | Lana   | 0911111111
3        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
4        |         | 電影票   | 100   | NULL    | NULL   | NULL
```

### 3\. RIGHT JOIN / RIGHT OUTER JOIN

取得右邊資料表的所有資料列，左邊資料表若不匹配則設為 NULL。

![](./img-03.png)

MySQL :

```sql
SELECT * FROM `order`
RIGHT JOIN `user` ON `user`.`user_id` = `order`.`user_id`;
```

結果 :

```
order_id | user_id | product | price | user_id |  name  | phone
---------|---------|---------|-------|---------|--------|---------
1        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
2        | P0002   | 電影票   | 100   | P0002   | Lana   | 0911111111
3        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
NULL     | NULL    | NULL    | NULL  | P0003   | Chien  | 0988888888
```

### 4\. FULL JOIN

取得左邊資料表和右邊資料表的所有資料列，若不匹配則設為 NULL。

![](./img-04.png)

MySQL :

不存在 FULL JOIN 用法

### 5\. CROSS JOIN

左邊資料表的所有資料列與右邊資料表的所有資料列的排列組合，若不匹配則設為 NULL。

合併資料表總列數 = 左邊資料表總列數 \* 右邊資料表總列數。

MySQL :

```sql
SELECT * FROM `order`
CROSS JOIN `user` ON `user`.`user_id` = `order`.`user_id`;
```

結果 :

```
order_id | user_id | product | price | user_id |  name  | phone
---------|---------|---------|-------|---------|--------|---------
1        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
2        | P0002   | 電影票   | 100   | P0002   | Lana   | 0911111111
3        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
```

📢 奇怪!!! 怎麼 CROSS JOIN 的結果怎麼只有三筆 !!!!\
查看官方文件後發現 :

- MySQL : JOIN = INNER JOIN = CROSS JOIN
- 標準 SQL : JOIN != INNER JOIN != CROSS JOIN

> [MySQL 官方文件](https://dev.mysql.com/doc/refman/8.0/en/join.html) :

> In MySQL, _JOIN_, _CROSS JOIN_, and _INNER JOIN_ are syntactic equivalents (they can replace each other). In standard SQL, they are not equivalent. _INNER JOIN_ is used with an _ON_ clause, _CROSS JOIN_ is used otherwise.

### 6\. NATURAL JOIN

根據資料表的相同欄位進行合併

```sql
SELECT * FROM `order` NATURAL JOIN `user`;
```

\= INNER JOIN 且 關聯資料表的欄位名字 user\_id相同

```sql
SELECT * FROM `order`
INNER JOIN `user` ON `user`.`user_id` = `order`.`user_id`;
```

結果 :

```
order_id | user_id | product | price | user_id |  name  | phone
---------|---------|---------|-------|---------|--------|---------
1        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
2        | P0002   | 電影票   | 100   | P0002   | Lana   | 0911111111
3        | P0001   | 環保杯   | 500   | P0001   | Sabina | 0912345678
```

## 小結 :

- INNER JOIN : 我和你都有的。
- LEFT JOIN : 我有的，但你不一定有的。
- RIGHT JOIN : 你有的，但我不一定有的。
- FULL JOIN : 我有的 + 你有的。
- CROSS JOIN : 我有的 \* 你有的。
- NATURAL JOIN : 我和你都有的。

## 附上案例 SQL 語法 :

```sql
-- 建立 訂單資料表 order
CREATE TABLE `order` (
  order_id INTEGER PRIMARY KEY,
  user_id TEXT NOT NULL,
  product TEXT NOT NULL,
  price INTEGER NOT NULL
);

-- 新增 訂單資料表 範例資料
INSERT INTO `order` VALUES (1, 'P0001', '環保杯', 500);
INSERT INTO `order` VALUES (2, 'P0002', '電影票', 100);
INSERT INTO `order` VALUES (3, 'P0001', '環保杯', 500);
INSERT INTO `order` VALUES (4, '', '電影票', 100);

-- 建立 使用者資料表 user
CREATE TABLE `user` (
  user_id varchar(255) PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL
);

-- 新增 使用者資料表 範例資料
INSERT INTO `user` VALUES ('P0001', 'Sabina', '0912345678');
INSERT INTO `user` VALUES ('P0002', 'Lana', '0911111111');
INSERT INTO `user` VALUES ('P0003', 'Chien', '0988888888');
```
