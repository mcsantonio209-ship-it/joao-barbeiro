"use client";

import { ReactNode, useState, useEffect, useLayoutEffect, useCallback } from "react";
import { IntroScreen } from "./IntroScreen";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function PageWrapper({ children }: { children: ReactNode }) {
  const [introFinished, setIntroFinished] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useIsomorphicLayoutEffect(() => {
    setIsMounted(true);
    if (sessionStorage.getItem("introPlayed")) {
      setIntroFinished(true);
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem("introPlayed", "true");
    setIntroFinished(true);
  }, []);

  return (
    <div className="w-full min-h-screen bg-background">
      {(!isMounted || !introFinished) && (
        <IntroScreen onComplete={handleIntroComplete} />
      )}
      {/* The rest of the site is always rendered and visible in the document flow. 
          The IntroScreen is a fixed overlay that will just cover it until scrolled away. */}
      {children}
    </div>
  );
}
