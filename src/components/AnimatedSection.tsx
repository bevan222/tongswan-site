"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Element should be visible if it's at or above the bottom of viewport
    // This catches: elements in viewport AND elements already scrolled past
    const check = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight + 100;
    };

    if (check()) {
      setVisible(true);
      return;
    }

    let raf: number;
    const poll = () => {
      if (check()) {
        setVisible(true);
        return;
      }
      raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
