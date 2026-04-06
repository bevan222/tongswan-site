"use client";

import AnimatedSection from "../AnimatedSection";

const agents = [
  {
    icon: "insights",
    name: "情報小編",
    subtitle: "Intelligence",
    desc: "24 小時自動巡覽社群平台，過濾輿情噪音，精準捕捉支持度變化與潛在對手動向。",
    tags: ["即時追蹤", "趨勢分析"],
  },
  {
    icon: "campaign",
    name: "公關小編",
    subtitle: "PR Analysis",
    desc: "評估每則情報的風險和機會，針對不同選民結構擬定最具共鳴的溝通調性。",
    tags: ["危機預警", "選民畫像"],
  },
  {
    icon: "edit_note",
    name: "發文小編",
    subtitle: "Writer",
    desc: "用你的語氣和價值觀產出質詢稿、新聞稿與高互動率的社群內容。",
  },
  {
    icon: "fact_check",
    name: "審核小編",
    subtitle: "Reviewer",
    desc: "嚴格查核事實、偵測敏感政治關鍵字，確保所有產出零出錯。",
  },
  {
    icon: "smart_toy",
    name: "辦公室主任",
    subtitle: "Director",
    desc: "統籌全局、分派任務、最終審核，處理繁雜行政聯繫工作。",
  },
  {
    icon: "chat",
    name: "候選人秘書",
    subtitle: "Secretary",
    desc: "你的私人智囊，隨時問策略和數據。",
  },
  {
    icon: "trending_up",
    name: "趨勢分析師",
    subtitle: "Analyst",
    desc: "聚合選區輿情，發現熱門議題。",
  },
];

export default function AgentTeam() {
  return (
    <section id="agents" className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-[1.75rem] font-semibold mb-4">
              認識你的 AI 辦公室團隊
            </h2>
            <p className="text-on-surface-variant">
              這不只是聊天機器人，而是根據政治辦公室實戰需求所訓練的專屬 AI Agents。
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="bg-surface-container-low hover:bg-surface-container rounded-xl p-6 transition-colors h-full">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
                  <span className="material-symbols-outlined">{agent.icon}</span>
                </div>
                <h3 className="text-lg font-bold mb-1">
                  {agent.name}{" "}
                  <span className="text-on-surface-variant font-normal text-sm">
                    {agent.subtitle}
                  </span>
                </h3>
                <p className="text-sm text-on-surface-variant mb-3">{agent.desc}</p>
                {agent.tags && (
                  <div className="flex gap-2">
                    {agent.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white rounded-full text-xs font-bold text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
