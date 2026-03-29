'use client';

import { useEffect } from 'react';

export default function CUScrollAnimations() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const gsapModule = await import('gsap');
      const gsap = gsapModule.default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Reveal single elements
        const revealEls = document.querySelectorAll('.cu-reveal');
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        // Stagger groups
        const staggerParents = document.querySelectorAll('.cu-stagger-group');
        staggerParents.forEach((parent) => {
          const items = parent.querySelectorAll('.cu-stagger-item');
          gsap.fromTo(
            items,
            { opacity: 0, y: 40, x: -10 },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 0.7,
              ease: 'power3.out',
              stagger: 0.12,
              scrollTrigger: {
                trigger: parent,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });

        // Fan-in for feature items
        const fanEls = document.querySelectorAll('.cu-fan-group');
        fanEls.forEach((parent) => {
          const items = parent.querySelectorAll('.cu-fan-item');
          gsap.fromTo(
            items,
            { opacity: 0, y: 30, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              ease: 'power2.out',
              stagger: 0.1,
              scrollTrigger: {
                trigger: parent,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });

        // Menu items stagger from left
        const menuGroups = document.querySelectorAll('.cu-menu-stagger');
        menuGroups.forEach((parent) => {
          const items = parent.querySelectorAll('.cu-menu-item');
          gsap.fromTo(
            items,
            { opacity: 0, x: -24 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              ease: 'power2.out',
              stagger: 0.07,
              scrollTrigger: {
                trigger: parent,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      });
    };

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
