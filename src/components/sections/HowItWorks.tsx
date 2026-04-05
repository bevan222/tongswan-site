"use client";

import AnimatedSection from "../AnimatedSection";

const steps = [
  {
    num: "01",
    title: "設定候選人 DNA",
    desc: "輸入你的政見、語氣風格、禁忌紅線，讓 AI 團隊認識你。",
  },
  {
    num: "02",
    title: "AI 團隊自動運作",
    desc: "AI 團隊 24 小時蒐集分析選區輿情，自動產出回覆草稿。",
  },
  {
    num: "03",
    title: "你在 Dashboard 審核發布",
    desc: "所有草稿經你確認後才會發出，一鍵送出省時省力。",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-card-bg/50">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            三步驟開始使用
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            簡單設定，立即啟用你的 AI 團隊
          </p>
        </AnimatedSection>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-accent/10 border border-accent/30 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-accent font-bold text-lg">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
