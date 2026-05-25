// topicsSpringBootCore.js — Registry combining all Spring Boot Core parts
import { SB_CORE_PART1 } from "./topicsSpringBootCore_part1";
import { SB_CORE_PART2A } from "./topicsSpringBootCore_part2a";
import { SB_CORE_PART2B } from "./topicsSpringBootCore_part2b";

const SB_CORE_REGISTRY = {
  ...SB_CORE_PART1,
  ...SB_CORE_PART2A,
  ...SB_CORE_PART2B,
};

export function getSpringBootCoreContent(courseId, sectionId, topicId) {
  return SB_CORE_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
