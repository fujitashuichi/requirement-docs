import type { ApiRequirement, Requirement, RequirementItem } from "../../../types/Requirements.js";

const priorityMap = {
  P0: "最優先",
  P1: "標準",
  P2: "非優先"
} as const;

export function renderFeatures(features: Requirement[]) {
  const normalItems = features.filter((item): item is RequirementItem => item.type === "normal");
  const apiItems = features.filter((item): item is ApiRequirement => item.type === "api");


  const renderNormal = (item: RequirementItem) => {
    return `### タイトル: ${item.title}
    ### 詳細:
    ${item.description}
    ### ステータス: ${item.status}
    ### 優先度: ${priorityMap[item.priority]}`
  }

  const renderApi = (item: ApiRequirement) => {
    return `### タイトル: ${item.title}
    ### 詳細:
    ${item.description}
    ### ステータス: ${item.status}
    ### メソッド: ${item.method}
    ### エンドポイント: ${item.endpoint}
    ### 優先度: ${priorityMap[item.priority]}`
  }


  return [
    ...normalItems.map(renderNormal),
    ...apiItems.map(renderApi)
  ].join("\n\n");
}
