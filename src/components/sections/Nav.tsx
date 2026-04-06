"use client";

export default function Nav() {
  return (
    <nav className="glass sticky top-0 z-40 flex justify-between items-center w-full px-6 py-3">
      <div className="flex items-center gap-8">
        <span className="text-xl font-bold text-primary font-headline">
          Tongswan
        </span>
        <div className="hidden md:flex gap-6 font-headline text-sm font-medium">
          <a
            className="text-primary font-semibold border-b-2 border-primary"
            href="#pain-points"
          >
            產品優勢
          </a>
          <a
            className="text-on-surface-variant hover:bg-primary-fixed/20 transition-colors px-2 py-1 rounded"
            href="#agents"
          >
            AI 幕僚團
          </a>
          <a
            className="text-on-surface-variant hover:bg-primary-fixed/20 transition-colors px-2 py-1 rounded"
            href="#pipeline"
          >
            運作流程
          </a>
          <a
            className="text-on-surface-variant hover:bg-primary-fixed/20 transition-colors px-2 py-1 rounded"
            href="#security"
          >
            安全與信任
          </a>
          <a
            className="text-on-surface-variant hover:bg-primary-fixed/20 transition-colors px-2 py-1 rounded"
            href="#contact"
          >
            聯絡我們
          </a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="#contact"
          className="primary-gradient px-5 py-2 rounded-xl text-on-primary text-sm font-bold hover:brightness-110 transition-all"
        >
          預約 Demo
        </a>
      </div>
    </nav>
  );
}
