import { useEffect } from "react";

export function useScrollAnimation(ref, onInView) {
  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onInView?.();
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, onInView]);
}

