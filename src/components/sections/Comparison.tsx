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
    traditional: "人工",
    generic: "可能失控",
    ours: "必經人工審核",
  },
];

export default function Comparison() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedSection>
          <h2 className="font-headline text-[1.75rem] font-semibold text-center mb-4">
            這不是 ChatGPT 加個對話框
          </h2>
          <p className="text-on-surface-variant text-center mb-16 max-w-xl mx-auto">
            看看我們和其他方案的差異
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="overflow-x-auto bg-surface-container-lowest rounded-2xl shadow-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="text-left py-4 px-6 text-on-surface-variant font-medium" />
                  <th className="text-center py-4 px-4 text-on-surface-variant font-medium text-sm">
                    傳統辦公室
                  </th>
                  <th className="text-center py-4 px-4 text-on-surface-variant font-medium text-sm">
                    通用 AI 工具
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-sm text-primary">
                    <div className="flex items-center justify-center gap-1">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      Tongswan
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-outline-variant/20 last:border-b-0 hover:bg-surface-container-low transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-sm">
                      {row.label}
                    </td>
                    <td className="py-4 px-4 text-center text-on-surface-variant text-sm">
                      {row.traditional}
                    </td>
                    <td className="py-4 px-4 text-center text-on-surface-variant text-sm">
                      {row.generic}
                    </td>
                    <td className="py-4 px-4 text-center text-sm text-primary font-semibold">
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
