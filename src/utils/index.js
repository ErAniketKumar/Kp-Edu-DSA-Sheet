import { LC_SLUGS } from "../data";

export function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function getLeetCodeUrl(problemNumber) {
  const slug = LC_SLUGS[problemNumber];
  return slug
    ? `https://leetcode.com/problems/${slug}/`
    : "https://leetcode.com/problemset/";
}

export function getDifficultyColor(difficulty) {
  if (difficulty === "easy") return { text: "#34d399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.25)" };
  if (difficulty === "hard") return { text: "#fb7185", bg: "rgba(251,113,133,0.12)", border: "rgba(251,113,133,0.25)" };
  return { text: "#fbbf24", bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.25)" };
}
