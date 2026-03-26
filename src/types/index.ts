import { Metadata } from "./metadata";
import { NonFunctionalRequirement } from "./nonFunctionRequirements";
import { Overview } from "./overviews";
import { Requirement } from "./Requirements";


export interface RequirementsDoc {
  overview: Overview;
  metadata: Metadata;
  features: Requirement[];
  nonFunctionalRequirements: NonFunctionalRequirement[];
}
