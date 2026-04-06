"use client";

import AnimatedSection from "../AnimatedSection";

const steps = [
  { icon: "database", label: "情報採集", desc: "24/7 監測海量輿情數據" },
  { icon: "analytics", label: "PR 策略分析", desc: "AI 評估最佳溝通時機" },
  { icon: "draw", label: "初稿產出", desc: "生成多版本內容供挑選" },
  { icon: "verified", label: "品質審核", desc: "確保精準與合規性" },
  { icon: "person_pin", label: "本人核定", desc: "最後一關由您掌控", highlight: true },
];

export default function SolutionOverview() {
  return (
    <section id="pipeline" className="py-24 bg-surface-container-lowest">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-headline text-[1.75rem] font-semibold mb-16 text-center">
            自動化的政治決策管線
          </h2>
        </AnimatedSection>

        {/* Desktop: horizontal flow */}
        <div className="hidden md:flex items-center justify-between gap-4 relative">
          {/* Connector line */}
          <div className="absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-outline-variant/40 -translate-y-1/2 -z-0" />

          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="flex items-center">
              <div className="flex flex-col items-center text-center max-w-[160px] relative z-10">
                <div
                  className={`${
                    step.highlight
                      ? "w-20 h-20 bg-primary shadow-xl border-4 border-primary-fixed"
                      : "w-16 h-16 bg-white shadow-md border-4 border-surface-container"
                  } rounded-full flex items-center justify-center mb-4`}
                >
                  <span
                    className={`material-symbols-outlined ${
                      step.highlight ? "text-white text-3xl" : "text-primary"
                    }`}
                  >
                    {step.icon}
                  </span>
                </div>
                <h4
                  className={`font-bold text-sm mb-2 ${
                    step.highlight ? "text-primary text-base" : ""
                  }`}
                >
                  {step.label}
                </h4>
                <p
                  className={`text-xs ${
                    step.highlight ? "font-bold text-primary" : "text-on-surface-variant"
                  }`}
                >
                  {step.desc}
                </p>
              </div>
              {i < steps.length - 1 && (
                <span className="material-symbols-outlined text-outline-variant/60 mx-2">
                  arrow_forward
                </span>
              )}
            </AnimatedSection>
          ))}
        </div>

        {/* Mobile: vertical flow, centered */}
        <div className="md:hidden space-y-4 max-w-xs mx-auto">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center gap-3">
                <div
                  className={`${
                    step.highlight
                      ? "w-16 h-16 bg-primary border-4 border-primary-fixed"
                      : "w-14 h-14 bg-white shadow-md border-4 border-surface-container"
                  } rounded-full flex items-center justify-center`}
                >
                  <span
                    className={`material-symbols-outlined ${
                      step.highlight ? "text-white" : "text-primary"
                    }`}
                  >
                    {step.icon}
                  </span>
                </div>
                <div>
                  <h3 className={`font-semibold ${step.highlight ? "text-primary" : ""}`}>
                    {step.label}
                  </h3>
                  <p className="text-on-surface-variant text-sm">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="text-outline-variant/40 text-center text-xl">
                  <span className="material-symbols-outlined rotate-90">arrow_forward</span>
                </div>
              )}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
