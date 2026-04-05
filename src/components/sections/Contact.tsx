"use client";

import AnimatedSection from "../AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-card-bg/50">
      <div className="max-w-2xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            想讓 AI 幫你顧選區？
          </h2>
          <p className="text-muted text-center mb-12 max-w-xl mx-auto">
            留下聯絡方式，我們會盡快安排 Demo 展示
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <form
            className="space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">姓名</label>
                <input
                  type="text"
                  placeholder="你的姓名"
                  className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  聯絡方式
                </label>
                <input
                  type="text"
                  placeholder="手機或 Email"
                  className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">選區</label>
              <input
                type="text"
                placeholder="例如：台北市大安區"
                className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">留言</label>
              <textarea
                rows={4}
                placeholder="想了解什麼？有什麼需求？"
                className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-accent hover:bg-accent-hover text-background font-semibold rounded-lg transition-colors text-lg"
            >
              預約 Demo
            </button>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
