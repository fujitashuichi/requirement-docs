import { Metadata } from "../../../types/metadata";

export function renderMetadata(metadata: Metadata) {
  const result =
  `## Title: ${metadata.title}
  ### Version: ${metadata.version}
  ### UpdatedAt: ${metadata.lastUpdated}`;

  return result;
}
