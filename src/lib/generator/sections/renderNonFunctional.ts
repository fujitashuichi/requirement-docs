import { NonFunctionalRequirement } from "../../../types/nonFunctionRequirements";

export function renderNonFunctionalFeatures(items: NonFunctionalRequirement[]) {
  const renderItem = (item: NonFunctionalRequirement) => {
    return `### カテゴリー: ${item.category}
    ### 詳細:
    ${item.description}`
  }

  return [
    ...items.map(renderItem)
  ].join("\n\n");
};
