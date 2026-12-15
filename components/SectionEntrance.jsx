"use client";

import { useEffect, useRef } from "react";

export default function SectionEntrance() {
  const marker = useRef(null);

  useEffect(() => {
    const root = marker.current.closest("main");
    if (!root || !("IntersectionObserver" in window)) return;

    const pending = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.enter = "visible";
        pending.delete(entry.target);
        observer.unobserve(entry.target);
      }
    }, { root, threshold: 0 });

    for (const element of root.querySelectorAll("[data-enter]")) {
      element.dataset.enter = "pending";
      pending.add(element);
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of pending) element.dataset.enter = "";
    };
  }, []);

  return <span ref={marker} hidden />;
}
