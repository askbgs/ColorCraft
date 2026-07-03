"use client";

import { useEffect, useRef } from "react";

/**
 * Custom dot + trailing ring cursor (desktop / fine pointers only).
 * The ring expands when hovering links & buttons via the .cursor-hover class.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip touch devices

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
      const t = e.target as HTMLElement;
      document.body.classList.toggle("cursor-hover", !!t.closest("a, button, [role='button']"));
    };

    // Ring lags behind the dot for a smooth trailing effect
    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot hidden lg:block" aria-hidden />
      <div ref={ringRef} className="custom-cursor-ring hidden lg:block" aria-hidden />
    </>
  );
}
