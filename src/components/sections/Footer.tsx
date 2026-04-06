export default function Footer() {
  return (
    <footer className="bg-surface-container-low py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <span className="text-lg font-black text-primary font-headline mb-4 block">
              Tongswan
            </span>
            <p className="text-sm text-on-surface-variant mb-6">
              為數位時代的領袖而生。我們提供最尖端的 AI
              政治決策輔助，守護民意，精準服務。
            </p>
            <div className="flex gap-4">
              <a
                className="text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">language</span>
              </a>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">mail</span>
              </a>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">share</span>
              </a>
            </div>
          </div>

          {/* TODO: 之後要用到再取消註解
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h5 className="font-bold text-sm uppercase tracking-wider">
                產品資訊
              </h5>
              <ul className="text-sm text-on-surface-variant space-y-2">
                <li><a className="hover:text-primary transition-colors" href="#">功能概覽</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">AI 幕僚介紹</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">安全白皮書</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-sm uppercase tracking-wider">
                關於我們
              </h5>
              <ul className="text-sm text-on-surface-variant space-y-2">
                <li><a className="hover:text-primary transition-colors" href="#">團隊介紹</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">成功案例</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">加入我們</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-sm uppercase tracking-wider">
                支援
              </h5>
              <ul className="text-sm text-on-surface-variant space-y-2">
                <li><a className="hover:text-primary transition-colors" href="#">說明中心</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">隱私條款</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">聯繫客服</a></li>
              </ul>
            </div>
          </div>
          */}
        </div>

        <div className="mt-16 pt-8 border-t border-outline-variant/30 text-center text-xs text-on-surface-variant">
          &copy; {new Date().getFullYear()} Tongswan AI Studio. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
