"use client";

import AnimatedSection from "../AnimatedSection";

const features = [
  {
    icon: "fingerprint",
    title: "候選人 DNA",
    desc: "設定一次形象、政見、紅線，全系統語氣一致。",
  },
  {
    icon: "handshake",
    title: "人機協作",
    desc: "AI 寫稿你做主，絕不自動發文出包。",
  },
  {
    icon: "summarize",
    title: "輿情報表",
    desc: "自動產出週報／月報，掌握選區動態。",
  },
  {
    icon: "lightbulb",
    title: "主動發文建議",
    desc: "AI 根據趨勢幫你想貼文主題和切入角度。",
  },
  {
    icon: "payments",
    title: "成本透明",
    desc: "每筆 AI 呼叫都有 log，費用清清楚楚。",
  },
  {
    icon: "rocket_launch",
    title: "半自動發布",
    desc: "審核通過一鍵送出，回覆自動複製到剪貼簿。",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-headline text-[1.75rem] font-semibold text-center mb-4">
            核心功能亮點
          </h2>
          <p className="text-on-surface-variant text-center mb-16 max-w-xl mx-auto">
            專為台灣地方政治場景打造的完整功能
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-bright transition-colors h-full">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary">
                    {f.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
