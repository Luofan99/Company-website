// gsap.ts（统一注册 + defaults）
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }

  ScrollTrigger.defaults({
    anticipatePin: 1,
    invalidateOnRefresh: true,
  });

  return { gsap, ScrollTrigger };
}
