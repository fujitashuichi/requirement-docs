import { RequirementsDoc } from "../../types";
import { renderFeatures } from "./sections/renderFeatures";
import { renderMetadata } from "./sections/renderMetadata";
import { renderNonFunctionalFeatures } from "./sections/renderNonFunctional";
import { renderOverview } from "./sections/renderOverview";

export function generateMarkdown(doc: RequirementsDoc): string {
  const sections = [
    renderMetadata(doc.metadata),
    renderOverview(doc.overview),
    renderFeatures(doc.features),
    renderNonFunctionalFeatures(doc.nonFunctionalRequirements),
  ];

  return sections.join('\n\n');
}