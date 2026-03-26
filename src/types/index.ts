import type { Metadata } from "./metadata.js";
import type { NonFunctionalRequirement } from "./nonFunctionRequirements.js";
import type { Overview } from "./overviews.js";
import type { Requirement } from "./Requirements.js";


export interface RequirementsDoc {
  overview: Overview;
  metadata: Metadata;
  features: Requirement[];
  nonFunctionalRequirements: NonFunctionalRequirement[];
}
