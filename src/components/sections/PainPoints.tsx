"use client";

import AnimatedSection from "../AnimatedSection";

const painPoints = [
  {
    icon: "📱",
    title: "訊息爆量看不完",
    desc: "選民在社群上反映問題，你根本沒時間一一查看回覆。",
  },
  {
    icon: "🗣️",
    title: "助理語氣不像你",
    desc: "請助理代回覆，語氣跟你差很多，粉絲一眼就看得出來。",
  },
  {
    icon: "🔎",
    title: "不知道選區在聊什麼",
    desc: "想經營社群但不知道選區最近在討論什麼議題。",
  },
  {
    icon: "⚠️",
    title: "怕回錯話踩紅線",
    desc: "怕回錯話、踩紅線，乾脆不回，錯失互動機會。",
  },
];

export default function PainPoints() {
  return (
    <section id="pain-points" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            經營選區，你是不是也遇到這些問題？
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            傳統的服務處運作模式，已經跟不上社群時代的節奏
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {painPoints.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-card-bg border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors h-full">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
