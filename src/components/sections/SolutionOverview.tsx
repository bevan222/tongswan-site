"use client";

import AnimatedSection from "../AnimatedSection";

const steps = [
  { icon: "🔍", label: "情報蒐集", desc: "自動巡覽社群平台" },
  { icon: "📊", label: "公關分析", desc: "評估風險與機會" },
  { icon: "✍️", label: "撰文回覆", desc: "用你的語氣寫稿" },
  { icon: "🛡️", label: "品質審核", desc: "多層把關不踩線" },
  { icon: "👤", label: "你按鍵發布", desc: "最終決定權在你" },
];

export default function SolutionOverview() {
  return (
    <section className="py-24 px-6 bg-card-bg/50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            一個人的辦公室，五個 AI 的戰力
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            從情報蒐集到發布，一條龍自動完成
          </p>
        </AnimatedSection>

        {/* Desktop: horizontal pipeline */}
        <div className="hidden md:flex items-start justify-between gap-2">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.12} className="flex items-start flex-1">
              <div className="flex flex-col items-center text-center flex-1">
                <div className="w-16 h-16 bg-background border-2 border-accent/30 rounded-2xl flex items-center justify-center text-3xl mb-3">
                  {step.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1">{step.label}</h3>
                <p className="text-muted text-xs">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="text-accent/60 text-2xl mt-4 mx-1 shrink-0">→</div>
              )}
            </AnimatedSection>
          ))}
        </div>

        {/* Mobile: vertical pipeline */}
        <div className="md:hidden space-y-4">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-background border-2 border-accent/30 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-semibold">{step.label}</h3>
                  <p className="text-muted text-sm">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="text-accent/40 text-center text-xl ml-6">↓</div>
              )}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
