"use client";

import { useEffect, useRef, useState } from "react";

type CounterStat = {
  value: number;
  suffix: string;
  label: string;
};

const stats: CounterStat[] = [
  { value: 80, suffix: "%", label: "Reduction in Admin Overload" },
  { value: 25, suffix: "+", label: "Years of Team Experience" },
  { value: 75, suffix: "%", label: "Faster Diagnostic Workflow" },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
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
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="flex items-baseline gap-1">
      <h1
        className="font-bold leading-[1.1] text-3xl md:text-[40px] lg:text-5xl xl:text-[60px] 2xl:text-7xl"
        style={{ fontVariantNumeric: "tabular-nums", display: "inline-block", minWidth: "2ch", textAlign: "right" }}
      >
        {count}
      </h1>
      <h2 className="suffix font-bold leading-[1.3] text-title">
        {suffix}
      </h2>
    </div>
  );
};

const CounterSection = () => {
  return (
    <section id="counter-section" className="py-10 md:py-15 lg:py-28" data-sttr-wrapper>
      <div className="container">
        <div className="flex flex-col items-center sm:grid sm:grid-cols-4 gap-5">
          <div data-sttr-card>
            <p className="text-base md:text-lg lg:text-xl md:max-w-68">
              ADVANCED
              <br className="hidden md:block" />
              {" "}INNOVATIONS
            </p>
          </div>
          <div className="col-span-3 justify-center flex sm:justify-between gap-5 flex-wrap lg:flex-row">
            {stats.map((stat, i) => (
              <div key={i} className="md:max-w-68 flex gap-7.5 items-center" data-sttr-card>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-base leading-normal">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
