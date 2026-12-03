---
title: "ORM 的 N+1 Problem"
description: "當你要查詢 N 筆資料，而這 N 筆資料都需要取得關聯資料， 總共就會查詢原資料表 1 次 + 關聯資料表 N 次， 若 N 為很大的數值，就會造成查詢效能很差， 這就是 N …"
pubDate: 2023-07-13
category: bread
card:
  label: ORM
  title: N+1 PROBLEM
  tag: Database
tags: [Database, ORM]
originalUrl: https://medium.com/madaneruneru/database-orm-n-1-problem-9085983a59ff
---

### 使用 ORM 常會遇到的效能問題

當你要查詢 N 筆資料，而這 N 筆資料都需要取得關聯資料，\
總共就會查詢原資料表 1 次 + 關聯資料表 N 次，\
若 N 為很大的數值，就會造成查詢效能很差，\
這就是 N + 1 Problem， 也有人說是 N + 1 Query。

## 先備知識 :

1. [正規化 Normalization](/sabina_blog/posts/database-normalization/)
2. [物件關聯對映 ORM](/sabina_blog/posts/orm-vs-query-builder/)

> 案例皆以 Yii2 為例

## 情境 :

電商系統的訂單資料，經過正規化後，設計為 訂單資料表 (order) 和 使用者資料表 (user) 兩張關聯資料表，\
要如何查詢 Sabina 的所有訂單資料 (已知 Sabina 的使用者編號為 P001) ?

```
訂單資料表 order
order_id | user_id | product | price
---------|---------|---------|-------
1        | P0001   | 環保杯   | 500

使用者資料表 user
user_id |  name  | phone
--------|--------|-----------
P0001   | Sabina | 0912345678
```

## 取得 Sabina 的所有訂單資料 :

- 透過 SQL 合併查詢兩張關聯表 :

```sql
SELECT * FROM `order` JOIN `user` WHERE `user.id` = 'P001';
```

- 透過 ORM 定義關聯資料，讓物件可以直接取得關聯資料 :

定義 使用者 與 訂單 之間的關係

```php
class User extends ActiveRecord
{
    // ...

    public function getOrders()
    {
        return $this->hasMany(Order::class, ['user_id' => 'id']);
    }
}

class Order extends ActiveRecord
{
    // ...

    public function getUser()
    {
        return $this->hasOne(User::class, ['id' => 'user_id']);
    }
}
```

取得關聯資料

```php
// 取得使用者物件
$user = User::findOne('P001');
// 透過訂單物件，取得關聯的使用者資料
$order = $user->orders;
```

此篇主要討論 ORM 的 N + 1 問題，\
故延續上述情境，\
並詳細探討 ORM 做法 :

查詢特定使用者 Sabina 的訂單資料 :

```php
// SELECT * FROM `user` WHERE `id` = 'P001';
$user = User::findOne('P001');
// SELECT * FROM `order` WHERE `user_id` = 'P0001';
$order = $user->orders;
```

### 延遲加載 Lazy Loading :

透過 user 物件取得關聯資料 orders 時，才會執行 SELECT 語句查詢關聯資料表，稱之為「**延遲加載 Lazy Loading**」。

若改為查詢所有使用者的訂單資料 :

```php
// SELECT * FROM `user`;
$users = User::find()->all();

foreach ($users as $user) {
    // SELECT * FROM `order` WHERE `user_id` = …;
    $orders = $user->orders;
}
```

## N + 1 Problem

因為延遲加載，每次取得使用者的訂單資料時，都需要執行一次查詢關聯資料表的語句，\
若使用者有 N 位，就需要查詢 N 次的訂單資料，\
**總共查詢的次數 = 查詢所有使用者 1 次 + 查詢所有使用者的訂單資料 N 次，**\
若 N 為很大的數值，就會造成**查詢效能很差**，\
就是我們這次要討論的 「**N + 1 問題」** !

### 改善方式 :

預先載入關聯資料，\
在取得使用者資料時，也一併先取得所以訂單資料，\
我們稱之為 「**預加載 Eager Loading**」。

查詢所有使用者的訂單資料 :

```php
// SELECT * FROM `user`;
$users = User::find()
  // SELECT * FROM `order` WHERE `user_id` IN (…)
  ->with('orders')
  ->all();

foreach ($users as $user) {
  // 預先加載關聯資料後，這邊就不會執行任何 select 了
  $orders = $user->orders;
}
```

### 預加載 Eager Loading

透過框架提供的ORM函式 with('orders') 預先加載關聯訂單資料後，for 迴圈就不會重複執行多次 select 語句了 !

### 小結 :

- ORM + Lazy Loading 取得一筆資料 => 沒問題
- ORM + Lazy Loading 取得多筆資料 => 造成 N+1 問題 => 導致效能太差
- ORM + Eager Loading => 改善 N + 1 問題

## 生活化案例 :

你有一位同事 Sabina ，請你幫忙去便利商店買東西，

Line 訊息 :

```
9:00 不小心太晚出門，想請你幫忙買蘋果麵包當早餐
9:05 覺得早餐應該配個抹茶拿鐵，想請你幫忙買杯抹茶拿鐵
9:15 突然想起今天沒帶便當，想請你幫忙順便買個御飯糰當午餐
9:20 覺得午餐只吃御飯糰，下午會餓，想請你也幫忙買顆布丁當作下午茶
```

### 資料庫取得資料 : 去便利商店買東西

### 延遲加載 :

1. 9:00 收到 Line 訊息，知道 Sabina 要請你買蘋果麵包，你就去買了 !
2. 9:05 收到 Line 訊息，知道 Sabina 要請你買抹茶拿鐵，你就去買了 !
3. 9:15 收到 Line 訊息，知道 Sabina 要請你買御飯糰，你就去買了 !
4. 9:20 收到 Line 訊息，知道 Sabina 要請你買布丁，你就去買了 !

**你去了****4次便利商店，才買到所有 Sabina 要的東西 !!!**

### 預先加載 :

1. 9:25 你收到所有訊息，你已經知道 Sabina 所有要買的東西 (蘋果麵包、抹茶拿鐵、御飯糰、布丁)

**你去了****1次便利商店，就買到所有 Sabina 要的東西 !!!**

## 名詞大雜燴 :

- **延遲加載 Lazy Loading** : 使用 ORM 查詢資料，但物件只取得自身資料，直到需要關聯資料時，才去執行查詢指令取得關聯資料。
- **預加載 Eager Loading** : 使用 ORM 查詢資料，但物件一併取得自身資料與關聯資料。
- **N + 1 Problem** : 使用 ORM 查詢資料，但設置延遲加載關聯資料，導致執行 N + 1 次查詢指令，造成效能很差的問題。
