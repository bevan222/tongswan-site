"use client";

import AnimatedSection from "../AnimatedSection";

const trustItems = [
  {
    icon: "lock",
    title: "封閉式數據環境",
    desc: "您的辦公室數據完全隔離，不參與公開模型訓練，確保絕對機密。",
  },
  {
    icon: "supervisor_account",
    title: "Human-in-the-loop",
    desc: "AI 負責流程優化，但涉及立場表述與重大決策，必須經由人類幕僚或本人授權發布。",
  },
  {
    icon: "history",
    title: "完整紀錄",
    desc: "所有 AI 呼叫有完整 log，每一步都可追溯。",
  },
  {
    icon: "visibility",
    title: "唯讀存取",
    desc: "候選人秘書唯讀存取，不能觸發任何自動流程。",
  },
];

export default function TrustSecurity() {
  return (
    <section id="security" className="py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="bg-surface-container-high rounded-3xl p-8 md:p-16 relative overflow-hidden">
            {/* Decorative background icon */}
            <div className="absolute top-0 right-0 p-12 opacity-5">
              <span className="material-symbols-outlined text-[240px]">security</span>
            </div>

            <div className="relative z-10">
              <h2 className="font-headline text-[1.75rem] font-semibold mb-6">
                安全、透明、且始終以人為本
              </h2>
              <p className="text-on-surface-variant mb-10 text-lg max-w-2xl">
                在政治場域，信任是唯一的貨幣。我們的 AI 系統設計遵循最嚴格的倫理與安全標準。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trustItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-primary shadow-sm">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-sm text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
