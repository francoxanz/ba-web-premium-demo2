"use client";

import type { ReactNode } from "react";

type HeroProjectTriggerProps = {
  projectId: string;
  className?: string;
  children: ReactNode;
};

export function HeroProjectTrigger({
  projectId,
  className = "",
  children
}: HeroProjectTriggerProps) {
  return (
    <button
      type="button"
      aria-label="Ver proyecto Casa GBA"
      className={className}
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("ba:open-project", {
            detail: { projectId }
          })
        );
      }}
    >
      {children}
    </button>
  );
}
