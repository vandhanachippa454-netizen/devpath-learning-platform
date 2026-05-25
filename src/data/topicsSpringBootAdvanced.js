// topicsSpringBootAdvanced.js — Registry combining all Spring Boot Advanced parts
import { SB_ADV_PART1A } from "./topicsSpringBootAdvanced_part1a";
import { SB_ADV_PART1B } from "./topicsSpringBootAdvanced_part1b";
import { SB_ADV_PART2A } from "./topicsSpringBootAdvanced_part2a";
import { SB_ADV_PART2B } from "./topicsSpringBootAdvanced_part2b";
import { SB_ADV_PART3A } from "./topicsSpringBootAdvanced_part3a";
import { SB_ADV_PART3B } from "./topicsSpringBootAdvanced_part3b";

const SB_ADV_REGISTRY = {
  ...SB_ADV_PART1A,
  ...SB_ADV_PART1B,
  ...SB_ADV_PART2A,
  ...SB_ADV_PART2B,
  ...SB_ADV_PART3A,
  ...SB_ADV_PART3B,
};

export function getSpringBootAdvancedContent(courseId, sectionId, topicId) {
  return SB_ADV_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
