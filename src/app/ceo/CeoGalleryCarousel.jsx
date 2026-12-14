// src/app/ceo/CeoGalleryCarousel.jsx
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 4500;

export default function CeoGalleryCarousel({ photos, name }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(null);
  const count = photos.length;

  const paused = hovering || userPaused || reducedMotion || count < 2;

  const goTo = useCallback(
    (index) => setActive(((index % count) + count) % count),
    [count]
  );
  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setActive((i) => (i - 1 + count) % count), [count]);

  // Respect the user's reduced-motion setting: no autoplay.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Autoplay. Re-arms whenever the slide changes, so manual clicks reset the timer.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, paused, next]);

  // Pause when the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setHovering(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") prev();
  };

  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) (delta < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <div
      className="ceoCarousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${name} photo gallery`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="ceoCarouselStage" aria-live={paused ? "polite" : "off"}>
        {photos.map((photo, index) => {
          const isActive = index === active;
          return (
            <figure
              key={photo.image}
              className={`ceoCarouselSlide${isActive ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={!isActive}
            >
              <Image
                src={photo.image}
                alt=""
                fill
                sizes="100vw"
                className="ceoCarouselBackdrop"
                aria-hidden="true"
              />
              <Image
                src={photo.image}
                alt={`${photo.title} — ${name}, Founder and CEO of UniSoft`}
                fill
                sizes="(max-width: 760px) 100vw, 1100px"
                priority={index === 0}
                className="ceoCarouselImage"
                style={{ objectPosition: photo.position || "center" }}
              />
              <div className="ceoCarouselShade" />
              <figcaption className="ceoCarouselCaption">
                <span>{photo.category}</span>
                <strong>{photo.title}</strong>
              </figcaption>
            </figure>
          );
        })}

        {count > 1 && (
          <>
            <button
              type="button"
              className="ceoCarouselArrow ceoCarouselArrow--prev"
              onClick={prev}
              aria-label="Previous photo"
            >
              <i className="ri-arrow-left-s-line" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ceoCarouselArrow ceoCarouselArrow--next"
              onClick={next}
              aria-label="Next photo"
            >
              <i className="ri-arrow-right-s-line" aria-hidden="true" />
            </button>
          </>
        )}

        <span className="ceoCarouselCounter">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>

      {count > 1 && (
        <div className="ceoCarouselControls">
          <div className="ceoCarouselDots" role="tablist" aria-label="Choose photo">
            {photos.map((photo, index) => (
              <button
                key={photo.image}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show ${photo.title}`}
                className={`ceoCarouselDot${index === active ? " is-active" : ""}`}
                onClick={() => goTo(index)}
              >
                <span
                  key={index === active ? `run-${active}-${paused}` : "idle"}
                  className="ceoCarouselDotFill"
                  style={
                    index === active && !reducedMotion
                      ? {
                          animationDuration: `${AUTOPLAY_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>

          {!reducedMotion && (
            <button
              type="button"
              className="ceoCarouselToggle"
              onClick={() => setUserPaused((value) => !value)}
              aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
            >
              <i
                className={userPaused ? "ri-play-fill" : "ri-pause-fill"}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      )}
    </div>
  );
}