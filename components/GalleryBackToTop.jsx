"use client";

import { useEffect, useRef, useState } from "react";

export default function GalleryBackToTop() {
  const root = useRef(null);
  const grip = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const page = root.current.closest(".collection-page");
    let frame = 0;
    let wasVisible;
    function update() {
      frame = 0;
      const range = page.scrollHeight - page.clientHeight;
      const nextVisible = range > 0 && page.scrollTop >= Math.min(page.clientHeight * .8, range * .5);
      if (nextVisible === wasVisible) return;
      wasVisible = nextVisible;
      setVisible(nextVisible);
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    page.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    return () => {
      cancelAnimationFrame(frame);
      page.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  function goToTop() {
    const page = root.current.closest(".collection-page");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    page.querySelector(".collection-return a")?.focus({ preventScroll: true });
    page.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div ref={root} className="gallery-sling" hidden={!visible}>
      <button type="button" aria-label="回到顶部"
        onClick={(event) => { if (event.detail === 0) goToTop(); }}
        onPointerDown={(event) => {
          if (event.button !== 0 || grip.current) return;
          grip.current = { id: event.pointerId, start: event.clientY, pull: 0 };
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.dataset.held = "";
        }}
        onPointerMove={(event) => {
          const drag = grip.current;
          if (drag?.id !== event.pointerId) return;
          drag.pull = event.clientY - drag.start;
          event.currentTarget.style.setProperty("--pull", Math.max(-60, Math.min(55, drag.pull * .58)) + "px");
        }}
        onPointerUp={(event) => {
          const drag = grip.current;
          if (drag?.id !== event.pointerId) return;
          grip.current = null;
          delete event.currentTarget.dataset.held;
          event.currentTarget.style.removeProperty("--pull");
          if (Math.abs(drag.pull) < 8 || Math.abs(drag.pull) >= 28) goToTop();
        }}
        onLostPointerCapture={(event) => {
          grip.current = null;
          delete event.currentTarget.dataset.held;
          event.currentTarget.style.removeProperty("--pull");
        }}
      >↑</button>
    </div>
  );
}
