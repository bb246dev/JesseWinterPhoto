"use client";

import { useEffect, useState } from "react";
import type { Portrait } from "./jesse-data";

export function PortraitGallery({ portraits }: { portraits: Portrait[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePortrait = activeIndex === null ? null : portraits[activeIndex];
  const columns = distributePortraits(portraits);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index === null ? index : (index + portraits.length - 1) % portraits.length));
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index === null ? index : (index + 1) % portraits.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, portraits.length]);

  return (
    <>
      <div className="portrait-grid">
        {columns.map((column, columnIndex) => (
          <div className="portrait-column" key={columnIndex}>
            {column.map(({ portrait, index }) => (
              <button
                aria-label={`Open ${portrait.alt}`}
                className="portrait-link"
                key={portrait.src}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <img
                  alt={portrait.alt}
                  height={portrait.height}
                  loading="lazy"
                  src={portrait.src}
                  width={portrait.width}
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      {activePortrait ? (
        <div className="lightbox" onClick={() => setActiveIndex(null)} role="dialog" aria-modal="true">
          <button className="lightbox-close" type="button" aria-label="Close">
            ×
          </button>
          <button
            className="lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + portraits.length - 1) % portraits.length);
            }}
            type="button"
            aria-label="Previous"
          >
            ‹
          </button>
          <img
            alt={activePortrait.alt}
            height={activePortrait.height}
            onClick={(event) => event.stopPropagation()}
            src={activePortrait.src}
            width={activePortrait.width}
          />
          <button
            className="lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % portraits.length);
            }}
            type="button"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      ) : null}
    </>
  );
}

function distributePortraits(portraits: Portrait[]) {
  const columns: { portrait: Portrait; index: number }[][] = [[], [], []];
  const heights = [0, 0, 0];

  portraits.forEach((portrait, index) => {
    const columnIndex = heights.indexOf(Math.min(...heights));
    columns[columnIndex].push({ portrait, index });
    heights[columnIndex] += portrait.height / portrait.width;
  });

  return columns;
}
