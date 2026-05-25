// src/data/topicsCoreJava.js — Core Java course content registry (104 topics)

import { CORE_JAVA_PART1 } from "./topicsCoreJava_part1";
import { CORE_JAVA_PART2 } from "./topicsCoreJava_part2";
import { CORE_JAVA_PART3 } from "./topicsCoreJava_part3";
import { CORE_JAVA_PART4 } from "./topicsCoreJava_part4";
import { CORE_JAVA_PART5 } from "./topicsCoreJava_part5";
import { CORE_JAVA_PART6A } from "./topicsCoreJava_part6a";
import { CORE_JAVA_PART6B } from "./topicsCoreJava_part6b";

export const CORE_JAVA_REGISTRY = {
  ...CORE_JAVA_PART1,
  ...CORE_JAVA_PART2,
  ...CORE_JAVA_PART3,
  ...CORE_JAVA_PART4,
  ...CORE_JAVA_PART5,
  ...CORE_JAVA_PART6A,
  ...CORE_JAVA_PART6B,
};

export function getCoreJavaContent(courseId, sectionId, topicId) {
  return CORE_JAVA_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
