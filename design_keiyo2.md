# 京葉線データベースアプリ（keiyo2） ページ遷移

## リソース名と機能

| 機能 | 表示・フォーム | 実際の処理 |
|---|---|---|
| 一覧 | get /keiyo2 | |
| 新規登録 | get /keiyo2/create | post /keiyo2 |
| 詳細表示 | get /keiyo2/:number | |
| 編集・更新 | get /keiyo2/edit/:number | post /keiyo2/update/:number |
| 削除 | 一覧・詳細ページ内のリンク | get /keiyo2/delete/:number |

## ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧 get /keiyo2" as list
    state "詳細 get /keiyo2/:number" as detail
    state "編集 get /keiyo2/edit/:number" as edit
    state "更新処理 post /keiyo2/update/:number" as update
    state "新規登録 get /keiyo2/create" as create
    state "登録フォーム /public/keiyo2_new.html" as form
    state "登録処理 post /keiyo2" as store
    state "削除処理 get /keiyo2/delete/:number" as del

    [*] --> list
    list --> detail : 駅名をクリック
    detail --> list : 駅一覧に戻る
    detail --> edit : 編集
    edit --> update : 登録
    edit --> list : 駅一覧に戻る
    update --> list : リダイレクト
    list --> create : 追加
    create --> form : リダイレクト
    form --> store : 登録
    form --> list : 駅一覧に戻る
    store --> list : リダイレクト
    list --> del : 削除（一覧の各行）
    detail --> del : 削除（詳細ページ）
    del --> list : リダイレクト
```

## 補足

- 削除は、一覧の各行と詳細ページの両方にリンクを置く。
- 削除処理・更新処理・登録処理は、処理後にすべて一覧（/keiyo2）へリダイレクトする。
- URLの `:number` は、データのIDではなく配列の位置（0始まり）である。
- `/keiyo2/create` は `/keiyo2/:number` より先に定義する（逆にすると create が番号として扱われるため）。