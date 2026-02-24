"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 29, suffix: "k+", label: "Daily Clinical Decisions Supported" },
  { value: 50, suffix: "k+", label: "Hours of Time Saved Annually" },
  { value: 95, suffix: "%", label: "Customer Satisfaction Rating" },
  { value: 80, suffix: "%", label: "Reduction in Reported Data Errors" },
];

function useCounterAnimation(targetValue: number, isVisible: boolean) {
  const [displayValue, setDisplayValue] = useState(0);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || animatedRef.current) return;

    animatedRef.current = true;
    const hasDecimals = String(targetValue).includes(".");
    const steps = Math.round(1.4 * 45);
    const increment = targetValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(targetValue);
        clearInterval(timer);
      } else {
        setDisplayValue(hasDecimals ? Number(current.toFixed(1)) : Math.floor(current));
      }
    }, 1000 / 45);

    return () => clearInterval(timer);
  }, [targetValue, isVisible]);

  return displayValue;
}

function CounterItem({
  item,
  index,
  isVisible,
}: {
  item: (typeof stats)[0];
  index: number;
  isVisible: boolean;
}) {
  const displayValue = useCounterAnimation(item.value, isVisible);

  return (
    <div
      className={`text-center flex flex-col items-center ${
        index === 0 || index === 3 ? "max-w-80" : "max-w-68"
      }`}
    >
      <div className="flex items-baseline gap-1">
        <h2
          className="font-bold leading-[1.3] count counter-number"
          style={{
            fontVariantNumeric: "tabular-nums",
            display: "inline-block",
            minWidth: "2ch",
            textAlign: "right",
          }}
        >
          {displayValue}
        </h2>
        <h2 className="suffix font-bold leading-[1.3] text-inherit text-title">
          {item.suffix}
        </h2>
      </div>
      <p className="pt-1 sm:pt-4 font-normal text-base sm:text-lg leading-[1.5]">
        {item.label}
      </p>
    </div>
  );
}

export default function AboutCounterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { root: null, rootMargin: "0px", threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (

    <section
      ref={sectionRef}
      id="about-counter-section"
      className="section-spacing"
      data-sttr-wrapper
    >
      <div className="container">
        <div className="max-w-310 pb-20">
          <h4
            className="text-center leading-[1.4] text-[20px] md:text-[24px] font-bold text-primary"
            data-sttr-card
          >
            Empowering the Future of Healthcare through Intelligent Systems
          </h4>
          <div data-sttr-card>
            <h3 className="about-text-split text-center leading-[1.2] text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold pt-5 md:pt-7.5">
              At Clinvero, we are dedicated to creating a healthier, more
              efficient world by making cutting-edge medical technology
              accessible and actionable for healthcare professionals. Our
              mission is to help hospitals, clinics, and research institutions
              elevate patient care standards and reduce operational complexity
              through reliable, data-driven, and compliant technology solutions.
              We combine deep clinical knowledge with state-of-the-art
              engineering to drive tangible improvements in global health
              outcomes.
            </h3>
          </div>
        </div>

        <div
          className="grid grid-cols-2 md:flex justify-between gap-4 sm:gap-x-10 gap-y-6 lg:gap-y-0 pt-10 lg:pt-15 flex-wrap border-t border-card-border"
          data-sttr-card
        >
          {stats.map((item, index) => (
            <CounterItem key={index} item={item} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
