// src/data/topicsBasicJava.js
// Basic Java course — combines part1 (topics 1-12) and part2 (topics 13-23)

import { BASIC_JAVA_REGISTRY_PART1 } from "./topicsBasicJava_part1";
import { BASIC_JAVA_REGISTRY_PART2 } from "./topicsBasicJava_part2";

export const BASIC_JAVA_REGISTRY = {
  ...BASIC_JAVA_REGISTRY_PART1,
  ...BASIC_JAVA_REGISTRY_PART2,
};

export function getBasicJavaContent(courseId, sectionId, topicId) {
  return BASIC_JAVA_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
