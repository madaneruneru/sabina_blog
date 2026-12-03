---
title: "ORM？Query Builder？"
description: "將 SQL 語句對應程式語言的函式，讓開發者透過組合函式可以操作資料庫"
pubDate: 2023-07-12
category: bread
card:
  label: "RAW SQL?"
  title: |-
    ORM ?
    QUERY BUILDER ?
  tag: Database
tags: [Database, ORM, Yii2]
originalUrl: https://medium.com/madaneruneru/database-orm-query-builder-8d46feff4cb3
---

### 取代撰寫 Raw SQL 的兩種方式

## Query Builder

將 SQL 語句對應程式語言的函式，讓開發者透過組合函式可以操作資料庫

優點 :

- 直觀且容易使用
- 避免 SQL Injection
- 跨資料庫兼容性，不需要更改程式碼

缺點 :

- 生成的語法不一定是最好的，大專案查詢效能會比較差
- 有些 SQL 語法不支援

## 物件關聯對映 Object Relational Mapping

基於 Query Builder 去操作資料庫，\
**將資料表對應程式語言的類別，讓開發者可以透過物件導向的方式操作資料。**

- 類別 (Class) => 資料表
- 物件 (Object) => 資料表的一筆資料
- 屬性 (Attribute) => 資料表的欄位

優點 :

- **快速開發**
- **提高程式碼的可讀性**

缺點 :

- **學習成本高，需要學習 ORM 相關用法**

## Query Builder v.s ORM

兩者都是**透過高階語言將 SQL 語法封裝成函式** 避免直接撰寫 Raw SQL，\
而 ORM 比 Query Builder 多了資源處理而已 !

## 範例 :

搜尋 user 資料表中，name 欄位為 Sabina 的 id 和 birthday 資料

- Raw SQL :

```sql
SELECT `id`, `birthday` FROM `user` WHERE `name` = 'Sabina';
```

- Query Builder (以 Yii2 為例) :

> SQL 語法 SELECT, FROM, WHERE 對應 select(), from(), where() 函式

```php
// Query Builder
$user = (new \yii\db\Query())
    ->select(['id', 'birthday'])
    ->from('user')
    ->where(['name' => 'Sabina'])
    ->one();

// user 會是 array 的型態
$id = $user['id'];
$birthday = $user['birthday'];
```

- ORM (以 Yii2 為例) :

> 物件 _User_ 是對應於資料庫中 user表格的模型

```php
// ORM 語句
$user = User::find()
    ->select(['id', 'birthday'])
    ->where(['name' => 'Sabina'])
    ->one();

// user 會是 object 的型態
$id = $user->id;
$birthday = $user->birthday;
```

```php
namespace app\models;

use yii\db\ActiveRecord;

/*
 * User 物件
 */
class User extends ActiveRecord
{
    public static function tableName()
    {
        return '{{user}}';
    }
}
```
