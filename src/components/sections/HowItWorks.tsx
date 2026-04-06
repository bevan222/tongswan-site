"use client";

import AnimatedSection from "../AnimatedSection";

const steps = [
  {
    num: "01",
    title: "設定候選人 DNA",
    desc: "輸入你的政見、語氣風格、禁忌紅線，讓 AI 團隊認識你。",
    icon: "tune",
  },
  {
    num: "02",
    title: "AI 團隊自動運作",
    desc: "AI 團隊 24 小時蒐集分析選區輿情，自動產出回覆草稿。",
    icon: "precision_manufacturing",
  },
  {
    num: "03",
    title: "你在 Dashboard 審核發布",
    desc: "所有草稿經你確認後才會發出，一鍵送出省時省力。",
    icon: "dashboard",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatedSection>
          <h2 className="font-headline text-[1.75rem] font-semibold text-center mb-4">
            三步驟開始使用
          </h2>
          <p className="text-on-surface-variant text-center mb-16 max-w-xl mx-auto">
            簡單設定，立即啟用你的 AI 團隊
          </p>
        </AnimatedSection>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="flex gap-6 items-start bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-bright transition-colors">
                <div className="w-14 h-14 primary-gradient rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <span className="text-on-primary font-bold text-lg font-headline">
                    {step.num}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="hidden md:flex w-10 h-10 bg-primary/10 rounded-lg items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">
                    {step.icon}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
