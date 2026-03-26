import type { Overview } from "../../../types/overviews.js";

export function renderOverview(overview: Overview) {
  const result =
  `### 開発理由や背景
  ${overview.purpose}

  ### 使用範囲
  ${overview.scope}

  ### ターゲット
  ${overview.targetAudience}
  `;

  return result;
}
