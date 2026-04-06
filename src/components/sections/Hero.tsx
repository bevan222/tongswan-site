"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const targets = el.querySelectorAll<HTMLElement>("[data-hero-animate]");
    targets.forEach((target) => {
      const delay = target.dataset.heroAnimate || "0";
      target.style.opacity = "0";
      target.style.transform = "translateY(30px)";
      target.style.transition = `opacity 0.8s ease-out ${delay}s, transform 0.8s ease-out ${delay}s`;

      requestAnimationFrame(() => {
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
      });
    });
  }, []);

  return (
    <header className="relative overflow-hidden pt-20 pb-32">
      {/* Background blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-primary-fixed/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[50%] bg-tertiary-fixed/10 blur-[100px] rounded-full" />
      </div>

      <div
        ref={containerRef}
        className="container mx-auto px-6 relative z-10"
      >
        <div className="max-w-4xl">
          <div
            data-hero-animate="0"
            className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-container rounded-full mb-8"
          >
            <span
              className="material-symbols-outlined text-sm text-on-tertiary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              rocket_launch
            </span>
            <span className="font-label text-[11px] font-bold uppercase tracking-widest text-on-tertiary-container">
              Empowering Local Leaders
            </span>
          </div>

          <h1
            data-hero-animate="0"
            className="font-headline text-[2.5rem] md:text-[3.5rem] leading-tight font-bold mb-6 text-on-surface"
          >
            一個人的辦公室，
            <br />
            <span className="text-primary">五個 AI 的戰力</span>
          </h1>

          <p
            data-hero-animate="0.2"
            className="text-[1.1rem] md:text-[1.25rem] text-on-surface-variant font-body mb-10 max-w-2xl leading-relaxed"
          >
            讓政治人物不需要大量人力，就能有效經營社群、回應選民需求。
            Tongswan 為您打造全天候運作的菁英幕僚團，讓每一份民意都能轉化為精確的政治決策。
          </p>

          <div
            data-hero-animate="0.4"
            className="flex flex-wrap gap-4"
          >
            <a
              href="#pain-points"
              className="primary-gradient px-8 py-4 rounded-xl text-on-primary font-bold shadow-lg hover:brightness-110 transition-all flex items-center gap-2"
            >
              了解更多
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
            <a
              href="#contact"
              className="bg-primary/5 px-8 py-4 rounded-xl text-primary font-bold hover:bg-primary/10 transition-all"
            >
              預約 Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
