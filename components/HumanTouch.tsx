"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextReveal from "@/components/ui/TextReveal";
import { TextStateSwap } from "@/components/ui/TextStateSwap";
import { LOCALE_COPY, Locale } from "@/constants/locale";

interface HumanTouchProps {
  id: string;
  locale: Locale;
}

const REST_TRANSFORMS = [
  { x: 0, y: 0, rot: 0, scale: 1, z: 30 }, // slot 0: top card
  { x: 14, y: 6, rot: 6.5, scale: 0.95, z: 20 }, // slot 1: middle card
  { x: -14, y: 9, rot: -7, scale: 0.91, z: 10 }, // slot 2: back card
];

const FAN_TRANSFORMS = [
  { x: 0, y: -10, rot: 0, scale: 1.03, z: 30 }, // slot 0: center card
  { x: 76, y: 8, rot: 13, scale: 0.96, z: 20 }, // slot 1: right fanned card
  { x: -76, y: 8, rot: -13, scale: 0.96, z: 20 }, // slot 2: left fanned card
];

const HumanTouch = ({ id, locale }: HumanTouchProps) => {
  const copy = LOCALE_COPY[locale].humanTouch;
  const images = copy.images;

  const [frontIndex, setFrontIndex] = useState(0);
  const [isStackHovered, setIsStackHovered] = useState(false);
  const [hoveredImageIdx, setHoveredImageIdx] = useState<number | null>(null);

  const total = images.length;

  const getSlotForImage = (imgIdx: number) =>
    (imgIdx - frontIndex + total) % total;

  const handleCardClick = (imgIdx: number) => {
    if (imgIdx === frontIndex) {
      setFrontIndex(prev => (prev + 1) % total);
    } else {
      setFrontIndex(imgIdx);
    }
  };

  const activeCaptionIndex =
    hoveredImageIdx !== null ? hoveredImageIdx : frontIndex;
  const activeImage = images[activeCaptionIndex] || images[0];

  return (
    <section id={id} className="section-padding pt-8">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl border-t border-theme-border/70 pt-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[20rem_1fr] gap-10 md:gap-12 items-center">
              {/* Interactive 3-Card Stack with Hover Fan */}
              <div className="flex flex-col items-center">
                <div
                  className="relative flex h-56 w-72 sm:w-80 items-center justify-center overflow-visible"
                  onMouseEnter={() => setIsStackHovered(true)}
                  onMouseLeave={() => {
                    setIsStackHovered(false);
                    setHoveredImageIdx(null);
                  }}
                  aria-label="Outside work photo stack"
                >
                  {/* Soft ambient organic shimmer glow behind stack */}
                  <div
                    aria-hidden="true"
                    className="organic-shimmer organic-phase-3 pointer-events-none absolute inset-4 rounded-full opacity-55 blur-xl"
                  />

                  {images.map((image, imgIdx) => {
                    const slot = getSlotForImage(imgIdx);
                    const base = isStackHovered
                      ? FAN_TRANSFORMS[slot]
                      : REST_TRANSFORMS[slot];
                    const isThisHovered = hoveredImageIdx === imgIdx;

                    const translateX = base.x;
                    const translateY = isThisHovered ? base.y - 14 : base.y;
                    const rotate = isThisHovered ? base.rot * 0.45 : base.rot;
                    const scale = isThisHovered
                      ? base.scale + 0.05
                      : base.scale;
                    const zIndex = isThisHovered ? 40 : base.z;

                    return (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => handleCardClick(imgIdx)}
                        onMouseEnter={() => setHoveredImageIdx(imgIdx)}
                        onMouseLeave={() => setHoveredImageIdx(null)}
                        onFocus={() => {
                          setIsStackHovered(true);
                          setHoveredImageIdx(imgIdx);
                        }}
                        onBlur={() => {
                          setIsStackHovered(false);
                          setHoveredImageIdx(null);
                        }}
                        aria-label={image.alt}
                        aria-pressed={imgIdx === frontIndex}
                        style={{
                          transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                          zIndex,
                          transition:
                            "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, border-color 300ms ease",
                        }}
                        className={`absolute h-44 w-40 sm:h-48 sm:w-44 overflow-hidden rounded-xl border-2 bg-white p-1.5 shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                          isThisHovered || slot === 0
                            ? "border-white shadow-xl shadow-theme-primary/15"
                            : "border-white/90 shadow-md"
                        }`}
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-lg bg-theme-background-alt">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={320}
                            height={360}
                            className="h-full w-full object-cover"
                            onError={e => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/profile-picture.JPG";
                            }}
                            draggable={false}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Swapping Caption & Stack Indicators */}
                <div className="mt-3 flex flex-col items-center gap-2 text-center">
                  <p className="text-xs font-semibold text-theme-primary font-heading min-h-[1.25rem]">
                    <TextStateSwap
                      text={activeImage.caption || activeImage.alt}
                    />
                  </p>

                  <div className="flex items-center gap-1.5">
                    {images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setFrontIndex(idx)}
                        aria-label={`Show ${img.alt}`}
                        aria-pressed={idx === frontIndex}
                        className={`h-2 rounded-full transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                          idx === frontIndex
                            ? "w-5 bg-theme-primary"
                            : "w-2 bg-theme-border hover:bg-theme-primary/50"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-[11px] text-theme-muted font-body">
                    {copy.stackHint}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-theme-primary mb-3 font-heading">
                  <TextReveal
                    text={copy.title}
                    shimmer="primary"
                    shimmerPhase="c"
                  />
                </h4>
                <div className="max-w-2xl">
                  {copy.body.map((text, idx) => (
                    <p
                      key={text}
                      className={`text-theme-secondary font-body leading-relaxed ${
                        idx > 0 ? "mt-3" : ""
                      }`}
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default HumanTouch;
