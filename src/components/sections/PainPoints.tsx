"use client";

import AnimatedSection from "../AnimatedSection";

const painPoints = [
  {
    icon: "query_stats",
    title: "訊息爆量看不完",
    desc: "選民在社群上反映問題，你根本沒時間一一查看回覆，錯失第一時間回應的機會。",
  },
  {
    icon: "edit_document",
    title: "稿件產出緩慢",
    desc: "社群貼文、新聞稿與質詢稿撰寫緩慢，難以跟上快速變化的政治議題。",
  },
  {
    icon: "groups",
    title: "人力配置失衡",
    desc: "幕僚忙於行政瑣事與重複回覆，無法投入深度的政策研究或戰略規劃。",
  },
  {
    icon: "shield_person",
    title: "形象管理斷層",
    desc: "助理代回覆語氣跟你差很多，難以維持一致且具權威感的政治品牌。",
  },
];

export default function PainPoints() {
  return (
    <section id="pain-points" className="py-24 bg-surface-container-low">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="font-headline text-[1.75rem] font-semibold text-center mb-4">
            經營選區，你是不是也遇到這些問題？
          </h2>
          <p className="text-on-surface-variant text-center mb-16 max-w-xl mx-auto">
            傳統的選民服務與社群經營耗費大量人力，卻往往難以追蹤成效。我們解決政治人物最頭痛的核心痛點。
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {painPoints.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="p-6 bg-surface-container-lowest rounded-xl flex gap-4 transition-all hover:bg-surface-bright h-full">
                <span
                  className="material-symbols-outlined text-primary mt-1 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {item.icon}
                </span>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
