"use client";

import { useEffect } from "react";

const DEFAULT_TITLE = "Yadyamini Saxena · AI Ops & Project Leadership";
const AWAY_TITLE = "✨ Yadyamini Saxena — Portfolio";

export function TabTitleGuard() {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleVisibilityChange = () => {
      document.title = document.hidden ? AWAY_TITLE : DEFAULT_TITLE;
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.title = DEFAULT_TITLE;
    };
  }, []);

  return null;
}
