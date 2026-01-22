"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useLandingScroll(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // 统一 ScrollTrigger 默认设置（你也可以按需调）
      ScrollTrigger.defaults({
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // 重要：字体/图片加载会影响布局，做一次 refresh 更稳
      // （如果你页面没图也无所谓）
      requestAnimationFrame(() => ScrollTrigger.refresh());

      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          ok: "(prefers-reduced-motion: no-preference)",
        },
        (c) => {
          const reduce = c.conditions?.reduce;
          const cleanups: Array<() => void> = [];

          // reduce-motion：直接设置到最终状态，避免动画
          if (reduce) {
            gsap.set(
              [
                q("[data-hero-title]"),
                q("[data-hero-sub]"),
                q("[data-hero-orb]"),
                q("[data-about-title]"),
                q("[data-about-lead] > *"),
                q("[data-about-card]"),
                q("[data-about-dot]"),
                q("[data-about-line]"),
                q("[data-product]"),
                q("[data-product-card]"),
                q("[data-node]"),
                q("[data-feature-card]"),
                q("[data-logo-item]"),
                q("[data-metric]"),
                q("[data-step]"),
                q("[data-cta-card]"),
                q("footer"),
              ],
              { clearProps: "all", opacity: 1, y: 0, x: 0, scale: 1 }
            );
            return () => {};
          }

          // ======================
          // 1) HERO
          // ======================
          const hero = q("[data-hero]");
          if (hero) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.6, // 微视差
              },
            });

            tl.fromTo(q("[data-hero-title]"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
              .fromTo(q("[data-hero-sub]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.45")
              .fromTo(
                q("[data-hero-orb]"),
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.9 },
                "-=0.7"
              );

            // 轻微漂浮（不绑 ScrollTrigger，纯装饰）
            gsap.to(q("[data-hero-orb]"), {
              y: -10,
              duration: 2.2,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          }

          // ======================
          // 2) ABOUT
          // ======================
          const about = q("[data-about]");
          if (about) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: about,
                start: "top 75%",
                end: "bottom 30%",
                toggleActions: "play none none reverse",
              },
            });

            tl.fromTo(q("[data-about-title]"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
              .fromTo(
                q("[data-about-lead] > *"),
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
                "-=0.35"
              )
              .fromTo(
                q("[data-about-card]"),
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.1 },
                "-=0.15"
              )
              // 点位（小装饰）更“科技风”
              .fromTo(
                q("[data-about-dot]"),
                { scale: 0.6, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.45, stagger: 0.02 },
                "-=0.35"
              )
              // 连接线从左展开
              .fromTo(
                q("[data-about-line]"),
                { scaleX: 0, opacity: 0, transformOrigin: "left center" },
                { scaleX: 1, opacity: 1, duration: 0.7 },
                "-=0.4"
              );

            const cards = Array.from(el.querySelectorAll("[data-about-card]")) as HTMLElement[];
            cards.forEach((card) => {
              const onEnter = () =>
                gsap.to(card, {
                  y: -6,
                  duration: 0.25,
                  ease: "power2.out",
                });
              const onLeave = () =>
                gsap.to(card, {
                  y: 0,
                  duration: 0.25,
                  ease: "power2.out",
                });

              card.addEventListener("mouseenter", onEnter);
              card.addEventListener("mouseleave", onLeave);

              cleanups.push(() => {
                card.removeEventListener("mouseenter", onEnter);
                card.removeEventListener("mouseleave", onLeave);
              });
            });
          }

          // ======================
          // 3) PRODUCT
          // ======================
          const product = q("[data-product]");
          if (product) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: product,
                start: "top 80%",
                end: "bottom 40%",
                toggleActions: "play none none reverse",
              },
            });

            tl.fromTo(q("[data-badge]"), { y: 12, opacity: 0 }, { y: 0, opacity: 1 })
              .fromTo(q("[data-title]"), { y: 24, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.3")
              .fromTo(q("[data-node]"), { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, "-=0.2");
          }

          // ======================
          // 4) FEATURES
          // ======================
          const features = q("[data-features]");
          if (features) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: features, start: "top 80%" } });
            tl.fromTo(q("[data-feature-card]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 });
          }

          // ======================
          // 5) LOGOS
          // ======================
          const logos = q("[data-logos]");
          if (logos) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: logos, start: "top 85%" } });
            tl.fromTo(q("[data-logo-item]"), { y: 8, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04 });
          }

          // ======================
          // 6) METRICS
          // ======================
          const metrics = q("[data-metrics]");
          if (metrics) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: metrics, start: "top 85%" } });
            tl.fromTo(q("[data-metric]"), { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 });
          }

          // ======================
          // 7) TIMELINE (内页 TimelineSection 已有内容)
          // ======================
          const timelineSec = q("[data-timeline]");
          if (timelineSec) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: timelineSec, start: "top 75%" } });
            tl.fromTo(q("[data-step]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12 });
          }

          // ======================
          // 8) CTA
          // ======================
          const cta = q("[data-cta]");
          if (cta) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: cta, start: "top 85%" } });
            tl.fromTo(q("[data-cta-card]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1 });
          }

          // ======================
          // 9) FOOTER（可选）
          // ======================
          const footer = q("footer");
          if (footer) {
            gsap.fromTo(footer, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
          }

          return () => cleanups.forEach((fn) => fn());
        }
      );

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    }, el);

    return () => ctx.revert();
  }, [root]);
}
