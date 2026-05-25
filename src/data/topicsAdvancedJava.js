// src/data/topicsAdvancedJava.js — Advanced Java course content registry (142 topics)

import { ADV_JAVA_PART1 }  from "./topicsAdvancedJava_part1";
import { ADV_JAVA_PART2 }  from "./topicsAdvancedJava_part2";
import { ADV_JAVA_PART3 }  from "./topicsAdvancedJava_part3";
import { ADV_JAVA_PART4 }  from "./topicsAdvancedJava_part4";
import { ADV_JAVA_PART5A } from "./topicsAdvancedJava_part5a";
import { ADV_JAVA_PART5B } from "./topicsAdvancedJava_part5b";
import { ADV_JAVA_PART6A } from "./topicsAdvancedJava_part6a";
import { ADV_JAVA_PART6B } from "./topicsAdvancedJava_part6b";
import { ADV_JAVA_PART7 }  from "./topicsAdvancedJava_part7";
import { ADV_JAVA_PART8A } from "./topicsAdvancedJava_part8a";
import { ADV_JAVA_PART8B } from "./topicsAdvancedJava_part8b";
import { ADV_JAVA_PART9 }  from "./topicsAdvancedJava_part9";
import { ADV_JAVA_PART10 } from "./topicsAdvancedJava_part10";

export const ADV_JAVA_REGISTRY = {
  ...ADV_JAVA_PART1,
  ...ADV_JAVA_PART2,
  ...ADV_JAVA_PART3,
  ...ADV_JAVA_PART4,
  ...ADV_JAVA_PART5A,
  ...ADV_JAVA_PART5B,
  ...ADV_JAVA_PART6A,
  ...ADV_JAVA_PART6B,
  ...ADV_JAVA_PART7,
  ...ADV_JAVA_PART8A,
  ...ADV_JAVA_PART8B,
  ...ADV_JAVA_PART9,
  ...ADV_JAVA_PART10,
};

export function getAdvancedJavaContent(courseId, sectionId, topicId) {
  return ADV_JAVA_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
