import type { RequirementsDoc } from "../../types/index.js";
import { renderFeatures } from "./sections/renderFeatures.js";
import { renderMetadata } from "./sections/renderMetadata.js";
import { renderNonFunctionalFeatures } from "./sections/renderNonFunctional.js";
import { renderOverview } from "./sections/renderOverview.js";

export function generateMarkdown(doc: RequirementsDoc): string {
  const sections = [
    renderMetadata(doc.metadata),
    renderOverview(doc.overview),
    renderFeatures(doc.features),
    renderNonFunctionalFeatures(doc.nonFunctionalRequirements),
  ];

  return sections.join('\n\n');
}