"use client";

import AnimatedSection from "../AnimatedSection";

const rows = [
  {
    label: "人力成本",
    traditional: "高（3-5 人）",
    generic: "低",
    ours: "低",
  },
  {
    label: "語氣一致性",
    traditional: "看助理功力",
    generic: "每次都要重新指示",
    ours: "候選人 DNA 自動套用",
  },
  {
    label: "風險把關",
    traditional: "靠人把關",
    generic: "無",
    ours: "多層 AI 審核",
  },
  {
    label: "選區輿情掌握",
    traditional: "手動追蹤",
    generic: "無",
    ours: "24 小時自動蒐集",
  },
  {
    label: "發文控制權",
    traditional: "✅ 人工",
    generic: "⚠️ 可能失控",
    ours: "✅ 必經人工審核",
  },
];

export default function Comparison() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            這不是 ChatGPT 加個對話框
          </h2>
          <p className="text-muted text-center mb-16 max-w-xl mx-auto">
            看看我們和其他方案的差異
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-card-border">
                  <th className="text-left py-4 px-4 text-muted font-medium" />
                  <th className="text-center py-4 px-4 text-muted font-medium text-sm">
                    傳統辦公室
                  </th>
                  <th className="text-center py-4 px-4 text-muted font-medium text-sm">
                    通用 AI 工具
                  </th>
                  <th className="text-center py-4 px-4 font-medium text-sm text-accent">
                    AI 辦公室系統
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-card-border/50 hover:bg-card-bg/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-sm">
                      {row.label}
                    </td>
                    <td className="py-4 px-4 text-center text-muted text-sm">
                      {row.traditional}
                    </td>
                    <td className="py-4 px-4 text-center text-muted text-sm">
                      {row.generic}
                    </td>
                    <td className="py-4 px-4 text-center text-sm text-accent font-medium">
                      {row.ours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
