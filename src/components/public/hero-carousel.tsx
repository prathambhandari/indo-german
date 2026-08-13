"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  primaryButtonLabel: string;
  primaryButtonUrl: string;
  secondaryButtonLabel: string;
  secondaryButtonUrl: string;
  durationSeconds: number;
};

export function HeroCarousel({
  slides,
  fallbackTitle,
  fallbackDescription,
}: {
  slides: HeroSlide[];
  fallbackTitle: string;
  fallbackDescription: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const current = slides[index] ?? slides[0];
  const duration = Math.max(3, current?.durationSeconds || 7);

  const go = useCallback(
    (next: number) => {
      if (!slides.length) return;
      setIndex((next + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced || paused || slides.length < 2) return;
    const timer = window.setTimeout(() => go(index + 1), duration * 1000);
    return () => window.clearTimeout(timer);
  }, [duration, go, index, paused, reduced, slides.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  if (!current) {
    return (
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{fallbackTitle}</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{fallbackDescription}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative min-h-[78vh] overflow-hidden bg-black text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Homepage highlights"
    >
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${slideIndex === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={slideIndex !== index}
        >
          {slide.backgroundImage ? (
            <Image
              src={slide.backgroundImage}
              alt={slide.title}
              fill
              priority={slideIndex === 0}
              fetchPriority={slideIndex === 0 ? "high" : "auto"}
              loading={slideIndex === 0 ? "eager" : "lazy"}
              quality={70}
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-neutral-900" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/55 to-black/20" />
        </div>
      ))}

      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 sm:px-6">
        <p className="text-sm text-white/70">{current.subtitle}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{current.title}</h1>
        {current.description ? (
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">{current.description}</p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {current.primaryButtonLabel ? (
            <Button nativeButton={false} render={<Link href={current.primaryButtonUrl || "/films"} />}>
              {current.primaryButtonLabel}
            </Button>
          ) : null}
          {current.secondaryButtonLabel ? (
            <Button
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              nativeButton={false}
              render={<Link href={current.secondaryButtonUrl || "/schedule"} />}
            >
              {current.secondaryButtonLabel}
            </Button>
          ) : null}
        </div>

        {slides.length > 1 ? (
          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/30"
              aria-label="Previous slide"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex flex-1 items-center gap-2">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => go(slideIndex)}
                  className="group relative h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                  aria-label={`Show ${slide.title}`}
                  aria-current={slideIndex === index}
                >
                  <span
                    key={`${slide.id}-${slideIndex === index}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-white"
                    style={{
                      width: slideIndex < index ? "100%" : slideIndex === index && (reduced || paused) ? "100%" : "0%",
                      animation:
                        slideIndex === index && !reduced && !paused
                          ? `hero-progress ${duration}s linear forwards`
                          : undefined,
                    }}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/30"
              aria-label="Next slide"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        ) : null}
      </div>

    </section>
  );
}
