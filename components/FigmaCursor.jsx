"use client";

import { useEffect, useRef } from "react";

const defaults = {
  "Colours.Fill": "#ffffff",
  "Colours.Gradient": false,
  Name: "13691670816",
  "Arrow size (px)": 22,
  "Corner radius": 1.75,
  Follow: 0.34,
  "Show name tag": true,
};

export default function FigmaCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const cursor = ref.current;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    function paint() {
      frame = 0;
      const follow = reduced.matches ? 1 : defaults.Follow;
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.hypot(targetX - x, targetY - y) > 0.15) {
        frame = requestAnimationFrame(paint);
      }
    }

    function hide() {
      active = false;
      delete root.dataset.figmaCursor;
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function move(event) {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.dataset.flipX = String(targetX > window.innerWidth - 100);
      cursor.dataset.flipY = String(targetY > window.innerHeight - 44);
      if (!active) {
        active = true;
        x = targetX;
        y = targetY;
        paint();
        root.dataset.figmaCursor = "active";
      } else if (!frame) {
        frame = requestAnimationFrame(paint);
      }
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    root.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      root.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  const size = defaults["Arrow size (px)"];
  return (
    <div ref={ref} className="figma-cursor" aria-hidden="true" style={{ "--cursor-fill": defaults["Colours.Fill"] }}>
      <svg width={size} height={size} viewBox="0 0 22 22">
        <path d="M2 2L16 8.5L9.5 11L7 17.5Z" fill="var(--cursor-fill)"
          stroke="var(--cursor-fill)" strokeWidth={defaults["Corner radius"]} strokeLinejoin="round" />
      </svg>
      {defaults["Show name tag"] && <span>{defaults.Name}</span>}
    </div>
  );
}
