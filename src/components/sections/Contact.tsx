"use client";

import AnimatedSection from "../AnimatedSection";

export default function Contact() {
  return (
    <>
      {/* CTA Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="font-headline text-[2.5rem] font-bold">
                讓 AI 成為您的超強幕僚
              </h2>
              <p className="text-lg text-on-surface-variant">
                現在就加入領先者的行列，用科技翻轉地方經營。我們提供專屬的一對一演示，為您的辦公室量身定制
                AI 升級方案。
              </p>
              <div className="flex justify-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  <span className="text-sm font-semibold">快速導入</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  <span className="text-sm font-semibold">在地化訓練</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  <span className="text-sm font-semibold">24/7 技術支援</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-6 max-w-2xl">
          <AnimatedSection>
            <h2 className="font-headline text-[1.75rem] font-semibold text-center mb-4">
              想讓 AI 幫你顧選區？
            </h2>
            <p className="text-on-surface-variant text-center mb-12 max-w-xl mx-auto">
              留下聯絡方式，我們會盡快安排 Demo 展示
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form
              className="space-y-5 bg-surface-container-lowest rounded-2xl p-8 shadow-sm"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    placeholder="你的姓名"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    聯絡方式
                  </label>
                  <input
                    type="text"
                    placeholder="手機或 Email"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">選區</label>
                <input
                  type="text"
                  placeholder="例如：台北市大安區"
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">留言</label>
                <textarea
                  rows={4}
                  placeholder="想了解什麼？有什麼需求？"
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full primary-gradient py-4 rounded-xl text-on-primary text-lg font-bold shadow-lg hover:brightness-110 transition-all"
              >
                預約 Demo
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
