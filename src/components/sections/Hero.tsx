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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1b3d] to-[#0a1628]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(45,212,191,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(240,198,116,0.05)_0%,_transparent_60%)]" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div ref={containerRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1
          data-hero-animate="0"
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
        >
          你的{" "}
          <span className="bg-gradient-to-r from-accent to-accent-gold bg-clip-text text-transparent">
            AI 服務處團隊
          </span>
        </h1>

        <p
          data-hero-animate="0.2"
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          讓政治人物不需要大量人力，就能有效經營社群、回應選民需求。
          <br className="hidden md:block" />
          五個 AI Agent 各司其職，幫你顧好選區大小事。
        </p>

        <div
          data-hero-animate="0.4"
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#pain-points"
            className="px-8 py-4 bg-accent hover:bg-accent-hover text-background font-semibold rounded-lg transition-colors text-lg"
          >
            了解更多
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-accent/40 hover:border-accent text-accent hover:bg-accent/10 font-semibold rounded-lg transition-all text-lg"
          >
            預約 Demo
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-muted/40 rounded-full flex justify-center pt-2 animate-bounce">
          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
}
