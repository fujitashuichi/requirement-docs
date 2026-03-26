export interface RequirementItem {
  type: "normal" | "api";
  id: string;
  title: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2';
  status: 'draft' | 'reviewed' | 'approved';
  dependOn?: string[]; // Mermaidの矢印（依存関係）に使用
}

export interface ApiRequirement extends RequirementItem {
  type: "api";
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | string;
  requestSchema?: any;  // Zodスキーマなどを想定
  responseSchema?: any;
}


export type Requirement =
  | RequirementItem
  | ApiRequirement
