"use client";

import { useEffect } from "react";
import { createLenis, destroyLenis } from "@/lib/lenis";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();

    const lenis = createLenis();
    if (!lenis) return;

    document.documentElement.classList.add("lenis");

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      destroyLenis();
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  return <>{children}</>;
}
