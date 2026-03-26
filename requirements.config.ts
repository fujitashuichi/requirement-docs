import { RequirementsDoc } from './src/types';

export const config: RequirementsDoc = {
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
  // 3. 機能要件 (ApiRequirement型を拡張)
  features: [
    {
      type: "normal",
      id: "F-001",
      title: "Zod Schema Validation",
      description: "レスポンスデータをZodスキーマで検証し、型不一致時に例外を投げる",
      priority: "P0",
      status: "draft",
    },
    {
      type: "api",
      endpoint: "",
      method: "POST",
      id: "F-002",
      title: "Axios Interceptor Integration",
      description: "認証トークンの付与や共通エラーハンドリングの自動化",
      priority: "P1",
      status: "draft",
      dependOn: ["F-001"]
    }
  ],
  // 4. 非機能要件
  nonFunctionalRequirements: [
    {
      category: "Performance",
      description: "ライブラリ自体のバンドルサイズを10kb以下に抑える",
    },
    {
      category: "Maintenance",
      description: "全ての公開APIにTypeScriptのJSDocによる説明を付与する",
    }
  ],
  // 5. 外部インターフェース / API仕様
  apiSpec: {
    baseUrl: "https://api.example.com",
    authStrategy: "Bearer",
  }
};
