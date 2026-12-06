"use client";

import { useState } from "react";

type YamiMarkProps = {
  label: string;
  meaning: string;
};

export function YamiMark({ label, meaning }: YamiMarkProps) {
  const [isOpen, setIsOpen] = useState(false);
  const tooltipId = "yami-meaning";

  return (
    <button
      type="button"
      onClick={() => setIsOpen((open) => !open)}
      onBlur={() => setIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          event.currentTarget.blur();
        }
      }}
      aria-label={label}
      aria-describedby={tooltipId}
      className="group relative inline-block cursor-help font-serif text-6xl leading-none tracking-[-0.05em] text-foreground transition-colors hover:text-accent focus-visible:text-accent sm:text-8xl"
    >
      <span aria-hidden="true">
        {label}
        <span className="text-accent transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
          .
        </span>
      </span>
      <span
        id={tooltipId}
        role="tooltip"
        className={`pointer-events-auto absolute bottom-full left-1/2 z-10 mb-1.5 w-max max-w-[min(16rem,calc(100vw-2rem))] -translate-x-1/2 whitespace-nowrap border border-border bg-background px-2.5 py-1.5 text-center font-sans text-[0.7rem] leading-snug tracking-normal text-muted transition duration-150 ease-out ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        } group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100`}
      >
        {meaning}
      </span>
    </button>
  );
}
