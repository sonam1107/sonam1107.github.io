import { useScroll, useTransform } from "motion/react";

// A vertical line that draws itself as the section scrolls past.
export function useScrollLine(ref) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
}
