"use client";

import { useEffect, useState } from "react";

/** 折りたたみの開閉。目次から `#id` で飛んできたときは自動で開く */
export function useOpenOnHash(id: string, defaultOpen = false) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useEffect(() => {
    const openIfTarget = () => {
      if (window.location.hash === `#${id}`) setIsOpen(true);
    };
    openIfTarget();
    window.addEventListener("hashchange", openIfTarget);
    return () => window.removeEventListener("hashchange", openIfTarget);
  }, [id]);

  return [isOpen, setIsOpen] as const;
}
