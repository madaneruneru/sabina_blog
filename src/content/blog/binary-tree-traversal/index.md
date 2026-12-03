---
title: "Binary Tree Traversal 二元樹走訪"
description: "Q: 以一個簡單的二元樹(Binary Tree)來當示意圖，若要遍歷所有節點，有幾種順序呢 ?"
pubDate: 2023-06-27
category: bread
card:
  label: Data Structure
  title: |-
    Binary Tree Traversal
    二元樹走訪
  tag: Tree
tags: [資料結構, Tree, LeetCode]
originalUrl: https://medium.com/madaneruneru/data-structure-tree-binary-tree-traversal-7769c9df59d0
---

> _原文網址 :_ [_\[Data Structure\]\[Tree\] — Binary Tree Traversal_](https://ithelp.ithome.com.tw/articles/10207571)_\
> 此文為 2022/04/23 重新複習後整理的新筆記_

## 前言
Q: 以一個簡單的二元樹(Binary Tree)來當示意圖，若要遍歷所有節點，有幾種順序呢 ?

![一棵簡單的二元樹：根節點 A，左子節點 B，右子節點 C](./tree-abc.svg)
_一棵簡單的二元樹_

A : 6 種哦，分別為 ABC、ACB、BAC、BCA、CAB、CBA。

根據二元樹(Binary Tree) 由左到右的特性，

只會剩下 ABC、BAC、BCA 三種順序 ，

分別被命名為 **前序走訪**、**中序走訪**及**後序走訪**。

## Binary Tree Traversal 二元樹走訪

> _按照順序逐一走訪樹(tree)的節點(node)\
> 簡單來說，就是_ **_樹(tree) 的所有節點都要走過一次 !!!_**

特性 :

1. 對於同一棵二元樹而言，三種走訪順序都是唯一的。
2. 根據根的走訪順序判斷是三種走訪的哪一種。

介紹三種走訪順序 :

### **前序走訪 (preorder traverse) :** _前序走訪就是 root 在前面_

順序 : _根 (Root)_ → 左子樹 (Left subtree) → 右子樹 (Right subtree)

實際練習題 :

[Binary Tree Preorder Traversal - LeetCode](https://leetcode.com/problems/binary-tree-preorder-traversal/)

```php
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     public $val = null;
 *     public $left = null;
 *     public $right = null;
 *     function __construct($val = 0, $left = null, $right = null) {
 *         $this->val = $val;
 *         $this->left = $left;
 *         $this->right = $right;
 *     }
 * }
 */
class Solution {

    public $res = [];

    /**
     * @param TreeNode $root
     * @return Integer[]
     */
    function preorderTraversal($root) {
        if ($root == null) return [];
        
        // 儲存根的值
        $this->res[] = $root->val;
 
        // 走訪左子樹
        $this->preorderTraversal($root->left);

        // 走訪右子樹
        $this->preorderTraversal($root->right);
        
        return $this->res;
    }
}
```

### **中序走訪 (inorder traverse) :** _中序走訪就是 root 在中間_

順序 : 左子樹(Left subtree) → _根(Root)_ → 右子樹(Right subtree)

實際練習題 :

[LeetCode - The World's Leading Online Programming Learning Platform](https://leetcode.com/problems/binary-tree-inorder-traversal/)

```php
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     public $val = null;
 *     public $left = null;
 *     public $right = null;
 *     function __construct($val = 0, $left = null, $right = null) {
 *         $this->val = $val;
 *         $this->left = $left;
 *         $this->right = $right;
 *     }
 * }
 */
class Solution {

    public $res = [];
    
    /**
     * @param TreeNode $root
     * @return Integer[]
     */
    function inorderTraversal($root) {
        if ($root == null) return [];
 
        // 走訪左子樹
        $this->inorderTraversal($root->left);

        // 儲存根的值
        $this->res[] = $root->val;

        // 走訪右子樹
        $this->inorderTraversal($root->right);
        
        return $this->res;
    }
}
```

### **後序走訪 (postorder traverse) :** _後序走訪就是 root 在後面_

順序 : 左子樹(Left subtree) → 右子樹(Right subtree) → _根 (Root)_

實際練習題 :

[Binary Tree Postorder Traversal - LeetCode](https://leetcode.com/problems/binary-tree-postorder-traversal/)

```php
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     public $val = null;
 *     public $left = null;
 *     public $right = null;
 *     function __construct($val = 0, $left = null, $right = null) {
 *         $this->val = $val;
 *         $this->left = $left;
 *         $this->right = $right;
 *     }
 * }
 */
class Solution {
    
    public $res = [];

    /**
     * @param TreeNode $root
     * @return Integer[]
     */
    function postorderTraversal($root) {
        if ($root == null) return [];
 
        // 走訪左子樹
        $this->postorderTraversal($root->left);

        // 走訪右子樹
        $this->postorderTraversal($root->right);
        
        // 儲存根的值
        $this->res[] = $root->val;
        
        return $this->res;
    }
}
```

---

## 總結

以此顆二元樹做為三種走訪方式的小結 :

![二元樹：A 的左子節點 B、右子節點 C；B 的子節點為 D、E；C 的左子節點為 F](./tree-traversal.svg)
_用來練習三種走訪的二元樹_

- 前序走訪 : ABDECF
- 中序走訪 : DBEACF
- 後序走訪 : DEBFCA

另外，還有一種走訪方式為 **Level-Order Traversal 層序遍歷**

是根據層級順序走訪樹的所有節點。

1. 不同層級(level) **由上而下** 依序走訪
2. 同一個層級 (level) **由左至右** 依序走訪

![層序走訪：依序為 A、B、C、D、E、F](./tree-level-order.svg)
_紅色數字為層序走訪的順序：A → B → C → D → E → F_

- 層序走訪 : ABCDEF

實際練習題 :

[LeetCode - The World's Leading Online Programming Learning Platform](https://leetcode.com/problems/binary-tree-level-order-traversal/)
