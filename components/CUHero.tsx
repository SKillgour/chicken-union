'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function CUHero() {
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const hoursRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const gsapModule = await import('gsap');
      const gsap = gsapModule.default;

      if (prefersReduced) {
        return;
      }

      ctx = gsap.context(() => {
        // Set initial states
        gsap.set(wordRefs.current, { y: 120, opacity: 0 });
        gsap.set(eyebrowRef.current, { y: 20, opacity: 0 });
        gsap.set(subRef.current, { y: 30, opacity: 0 });
        gsap.set(ctasRef.current, { y: 20, opacity: 0 });
        gsap.set(hoursRef.current, { y: 10, opacity: 0 });

        const tl = gsap.timeline({ delay: 0.2 });

        tl.to(eyebrowRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
        });

        tl.to(
          wordRefs.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power4.out',
            stagger: 0.15,
          },
          '-=0.3'
        );

        tl.to(
          subRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.4'
        );

        tl.to(
          ctasRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          '-=0.3'
        );

        tl.to(
          hoursRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
          },
          '-=0.2'
        );
      });
    };

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const setWordRef = (index: number) => (el: HTMLSpanElement | null) => {
    wordRefs.current[index] = el;
  };

  return (
    <section className="cu-hero">
      <Image
        src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1800&q=80"
        alt="Crispy fried chicken at Chicken Union Palmerston North"
        fill
        priority
        className="cu-hero-img"
        sizes="100vw"
      />
      <div className="cu-hero-overlay" />

      <div className="container">
        <div className="cu-hero-content">
          <div className="cu-hero-eyebrow" ref={eyebrowRef}>
            Palmerston North, New Zealand
          </div>

          <h1 className="cu-hero-heading">
            <span className="cu-hero-word" ref={setWordRef(0)}>Join</span>
            <span className="cu-hero-word" ref={setWordRef(1)}>The</span>
            <span className="cu-hero-word-accent" ref={setWordRef(2)}>Union.</span>
          </h1>

          <p className="cu-hero-sub" ref={subRef}>
            Crispy. Saucy. Bold. Palmerston North&apos;s home of proper fried chicken.
          </p>

          <div className="cu-hero-ctas" ref={ctasRef}>
            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-btn-primary"
            >
              Order Now
            </a>
            <a href="/menu" className="cu-btn-ghost">
              See the Menu
            </a>
          </div>

          <div className="cu-hero-hours" ref={hoursRef}>
            <span className="cu-pulse-dot" />
            Open Tue - Sun, 11AM - 9PM
          </div>
        </div>
      </div>
    </section>
  );
}
