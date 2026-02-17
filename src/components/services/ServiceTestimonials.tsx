"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { testimonials, type Testimonial } from "@/data/testimonialsData";
import { stats, type CounterStat } from "@/data/counterStatsData";

/* ─── Testimonial Card ─── */
function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="shrink-0 w-full p-7 md:p-10 bg-white rounded-4xl border border-card-border">
      <h4 className="font-bold leading-8">{item.title}</h4>
      <p className="pt-7 text-base leading-[1.65]">{item.quote}</p>
      <div className="flex gap-4 pt-12">
        <Image
          className="rounded-2xl object-cover"
          src={item.image}
          alt={item.author}
          width={56}
          height={56}
        />
        <div>
          <span className="text-title text-lg font-semibold">{item.author}</span>
          <p className="text-sm font-normal">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Animated Counter ─── */
function AnimatedCounter({ stat }: { stat: CounterStat }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animateCount = () => {
    const duration = 2000;
    const startTime = performance.now();
    const step = stat.step ?? 1;
    const decimals = stat.decimals ?? 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      let current = eased * stat.value;

      if (decimals > 0) {
        current = Math.round(current / step) * step;
        current = parseFloat(current.toFixed(decimals));
      } else {
        current = Math.round(current);
      }

      setCount(current);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const displayValue = stat.decimals
    ? count.toFixed(stat.decimals)
    : count.toLocaleString();

  return (
    <div ref={ref}>
      <div className="flex items-baseline gap-1">
        <h2
          className="font-bold leading-[1.3]"
          style={{
            fontVariantNumeric: "tabular-nums",
            display: "inline-block",
            minWidth: displayValue.length > 3 ? "4ch" : "2ch",
            textAlign: "right",
          }}
        >
          {displayValue}
        </h2>
        <h2 className="font-bold leading-[1.3] text-title">
          {stat.suffix}
        </h2>
      </div>
      <p className="pt-1 sm:pt-4 font-normal text-base sm:text-lg leading-normal">
        {stat.label}
      </p>
    </div>
  );
}

/* ─── Main Component ─── */
export default function ServiceTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const sliderRef = useRef<HTMLDivElement>(null);

  const maxIndex = Math.max(0, testimonials.length - slidesPerView);

  useEffect(() => {
    const updateSlidesPerView = () => {
      const width = window.innerWidth;
      if (width < 640) setSlidesPerView(1);
      else if (width < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [slidesPerView, maxIndex, currentIndex]);

  // Auto-slide every 4 seconds, loops back to start
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex]);

  const slideWidthPercent = 100 / slidesPerView;
  const gap = 28;

  return (
    <section
      id="testimonials-counter-section"
      className="section-spacing bg-linear-to-b from-[#C6E6E0] to-white/0"
      data-sttr-wrapper
    >
      <div className="container">
        {/* Header */}
        <div className="flex justify-between items-center gap-3 flex-wrap" data-sttr-card>
          <h2 className="font-bold leading-[1.3]">Trust Testimonials</h2>

          <div className="flex gap-3">
            <button
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="bg-white/50 border border-border-color w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-primary hover:text-white transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Previous testimonial"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              >
                <path d="M19.5 12h-15m0 0l5.625-6M4.5 12l5.625 6" />
              </svg>
            </button>

            <button
              onClick={goNext}
              disabled={currentIndex >= maxIndex}
              className="bg-white/50 border border-border-color w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-primary hover:text-white transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Next testimonial"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              >
                <path d="M4 12h16m0 0l-6-6m6 6l-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden pt-12" data-sttr-card>
          <div
            className="transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${currentIndex * slideWidthPercent}% - ${(currentIndex * gap) / slidesPerView}px))`,
            }}
          >
            <div
              ref={sliderRef}
              className="flex"
              style={{ gap: `${gap}px` }}
            >
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="shrink-0"
                  style={{
                    width: `calc(${slideWidthPercent}% - ${((slidesPerView - 1) * gap) / slidesPerView}px)`,
                  }}
                >
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Counter Stats */}
        <div
          className="grid grid-cols-2 md:flex justify-between gap-4 sm:gap-x-10 gap-y-6 lg:gap-y-0 pt-15 flex-wrap"
          data-sttr-card
        >
          {stats.map((stat) => (
            <AnimatedCounter key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
