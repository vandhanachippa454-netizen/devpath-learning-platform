// topicsSpringBootBasics.js — Registry combining all Spring Boot Basics parts
import { SB_BASICS_PART1A } from "./topicsSpringBootBasics_part1a";
import { SB_BASICS_PART1B } from "./topicsSpringBootBasics_part1b";
import { SB_BASICS_PART2 } from "./topicsSpringBootBasics_part2";
import { SB_BASICS_PART3 } from "./topicsSpringBootBasics_part3";

const SB_BASICS_REGISTRY = {
  ...SB_BASICS_PART1A,
  ...SB_BASICS_PART1B,
  ...SB_BASICS_PART2,
  ...SB_BASICS_PART3,
};

export function getSpringBootBasicsContent(courseId, sectionId, topicId) {
  return SB_BASICS_REGISTRY[`${courseId}::${sectionId}::${topicId}`] || null;
}
