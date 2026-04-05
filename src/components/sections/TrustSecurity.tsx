"use client";

import AnimatedSection from "../AnimatedSection";

const items = [
  {
    icon: "🏠",
    title: "本機部署",
    desc: "資料不離開你的電腦，隱私完全掌控。",
  },
  {
    icon: "📝",
    title: "完整紀錄",
    desc: "所有 AI 呼叫有完整 log，每一步都可追溯。",
  },
  {
    icon: "🔒",
    title: "人工最終確認",
    desc: "最終發布必經人工確認，不可能全自動失控。",
  },
  {
    icon: "👁️",
    title: "唯讀存取",
    desc: "候選人秘書唯讀存取，不能觸發任何自動流程。",
  },
];

export default function TrustSecurity() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            你的資料，你掌控
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            安全、透明、可控 — 這是我們的設計原則
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex gap-4 items-start bg-card-bg border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors">
                <div className="text-3xl shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
