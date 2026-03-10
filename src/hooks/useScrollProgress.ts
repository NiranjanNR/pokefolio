"use client";
import { useState, useEffect, useCallback } from "react";

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const el = document.documentElement;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const current = el.scrollTop || window.scrollY;
    setScrollY(current);
    setProgress(maxScroll > 0 ? Math.min(1, current / maxScroll) : 0);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { progress, scrollY };
}
