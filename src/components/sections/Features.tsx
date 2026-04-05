"use client";

import AnimatedSection from "../AnimatedSection";

const features = [
  {
    icon: "🧬",
    title: "候選人 DNA",
    desc: "設定一次形象、政見、紅線，全系統語氣一致。",
  },
  {
    icon: "🤝",
    title: "人機協作",
    desc: "AI 寫稿你做主，絕不自動發文出包。",
  },
  {
    icon: "📋",
    title: "輿情報表",
    desc: "自動產出週報／月報，掌握選區動態。",
  },
  {
    icon: "💡",
    title: "主動發文建議",
    desc: "AI 根據趨勢幫你想貼文主題和切入角度。",
  },
  {
    icon: "💰",
    title: "成本透明",
    desc: "每筆 AI 呼叫都有 log，費用清清楚楚。",
  },
  {
    icon: "🚀",
    title: "半自動發布",
    desc: "審核通過一鍵送出，回覆自動複製到剪貼簿。",
  },
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-card-bg/50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            核心功能亮點
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            專為台灣地方政治場景打造的完整功能
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="bg-background border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors h-full">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
