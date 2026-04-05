"use client";

import AnimatedSection from "../AnimatedSection";

const agents = [
  {
    icon: "🔍",
    name: "情報小編",
    desc: "24 小時自動巡覽 Threads，找出選區相關貼文",
  },
  {
    icon: "📊",
    name: "公關小編",
    desc: "評估每則情報的風險和機會，決定該不該回",
  },
  {
    icon: "✍️",
    name: "發文小編",
    desc: "用你的語氣和價值觀寫出回覆草稿",
  },
  {
    icon: "🛡️",
    name: "審核小編",
    desc: "全鏈路品質把關，確保不踩紅線",
  },
  {
    icon: "🧠",
    name: "辦公室主任",
    desc: "統籌全局、分派任務、最終審核",
  },
  {
    icon: "💬",
    name: "候選人秘書",
    desc: "你的私人智囊，隨時問策略和數據",
  },
  {
    icon: "📈",
    name: "趨勢分析師",
    desc: "聚合選區輿情，發現熱門議題",
  },
];

export default function AgentTeam() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            認識你的 AI 辦公室團隊
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            七個 AI Agent 各司其職，模擬真實辦公室分工
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="bg-card-bg border border-card-border rounded-xl p-6 hover:border-accent/30 transition-all hover:-translate-y-1 h-full">
                <div className="text-4xl mb-3">{agent.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-accent">
                  {agent.name}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {agent.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
