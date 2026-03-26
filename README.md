## requirement-docs
構造化された要件定義書を提示します


* ### 1. requirements.config.ts を編集
  プロジェクト・各機能の名前や説明等を書きます
```ts
export const config: RequirementsDoc = {
  // 0. メタデータ
  metadata: {
    title: "Type-safe API Client Project",
    version: "1.0.0",
    lastUpdated: new Date().toISOString(),
  },
  // 1. 導入・背景 & 2. システム概要
  overview: {
    purpose: "fetch/axiosを抽象化し、実行時の型安全性を担保する軽量ライブラリの構築",
    scope: "ブラウザおよびNode.js環境での利用",
    targetAudience: "フロントエンド開発者",
  },
  ......
```

* ### 2. mdを生成する
```sh
> npm run gen
```

* ### 3. スキーマをJSON形式で出力する
```sh
> npm run gen:schema-json
```
