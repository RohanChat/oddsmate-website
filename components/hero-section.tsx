"use client"

import { CANONICAL_COPY, CTA_LABEL, HERO_H1, HERO_SUB } from "@/lib/positioning"

export function HeroSection() {
  return (
    <section
      id="heroSection"
      className="flex min-h-screen flex-col justify-center pb-16 pt-32 max-md:pb-10 max-md:pt-28"
    >
      <h1 className="max-w-[920px] text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.08] tracking-[-0.04em] text-foreground">
        {HERO_H1}
      </h1>
      <p className="mt-6 max-w-[680px] text-left text-[1.25rem] font-normal leading-relaxed text-muted-foreground max-md:text-[1rem]">
        {HERO_SUB}
      </p>
      <h2 className="mt-10 text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-primary">
        What is ODDS/MATE?
      </h2>
      <p className="mt-3 max-w-[720px] text-[1.05rem] font-normal leading-relaxed text-foreground/85 max-md:text-[0.95rem]">
        {CANONICAL_COPY}
      </p>
      <div className="mt-10 flex justify-center">
        <button
          onClick={() =>
            window.dispatchEvent(new CustomEvent("oddsmate:open-popup"))
          }
          className="cursor-pointer rounded-full border-2 border-primary/30 bg-secondary px-12 py-4 font-sans text-base font-semibold tracking-[0.02em] text-foreground shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:shadow-[0_8px_30px_rgba(156,132,163,0.4)] max-md:px-10 max-md:py-3.5 max-md:text-[0.9rem]"
        >
          {CTA_LABEL}
        </button>
      </div>
    </section>
  )
}
