'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseStaggerAnimationOptions {
  /**
   * Whether to wait for preloader to finish before initializing
   * @default true
   */
  waitForPreloader?: boolean;
  /**
   * Custom animation from properties
   * @default { y: 100, opacity: 0, filter: "blur(16px)" }
   */
  from?: gsap.TweenVars;
  /**
   * Custom animation to properties
   * @default { y: 0, opacity: 1, filter: "blur(0px)", ease: "power3.out", duration: 0.6 }
   */
  to?: gsap.TweenVars;
  /**
   * Animation duration in seconds
   * @default 0.6
   */
  duration?: number;
  /**
   * Stagger delay between cards
   * @default 0.04
   */
  stagger?: number;
  /**
   * Timeline position offset
   * @default "-=0.4"
   */
  position?: string | number;
  /**
   * ScrollTrigger start position
   * @default "top 80%"
   */
  start?: string;
  /**
   * ScrollTrigger end position
   * @default "top 40%"
   */
  end?: string;
}

/**
 * useStaggerAnimation Hook
 * 
 * Custom hook for stagger animations on elements with data-sttr-wrapper and data-sttr-card attributes.
 * Automatically finds all wrappers and animates cards with stagger effect on scroll.
 * 
 * @param {UseStaggerAnimationOptions} options - Animation configuration options
 * 
 * @example
 * // Basic usage
 * useStaggerAnimation();
 * 
 * @example
 * // With custom options
 * useStaggerAnimation({
 *   stagger: 0.1,
 *   duration: 0.8,
 *   waitForPreloader: false
 * });
 */
export function useStaggerAnimation(options: UseStaggerAnimationOptions = {}) {
  const {
    waitForPreloader = true,
    from = { y: 100, opacity: 0, filter: 'blur(16px)' },
    to: customTo = {},
    duration = 0.6,
    stagger = 0.04,
    position = '-=0.4',
    start = 'top 80%',
    end = 'top 40%',
  } = options;

  // Merge duration into to object if provided
  const to = {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    ease: 'power3.out',
    duration: duration,
    ...customTo,
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Wait for preloader to finish
    const waitForPreloaderFinish = () => {
      if (!waitForPreloader) {
        return Promise.resolve();
      }

      return new Promise<void>((resolve) => {
        // Check if preloader is already done
        if (!document.documentElement.classList.contains('preloader-active')) {
          setTimeout(resolve, 100);
          return;
        }

        // Watch for preloader-active class removal
        const observer = new MutationObserver(() => {
          if (!document.documentElement.classList.contains('preloader-active')) {
            observer.disconnect();
            setTimeout(resolve, 300);
          }
        });

        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['class'],
        });

        // Fallback timeout
        setTimeout(() => {
          observer.disconnect();
          resolve();
        }, 5000);
      });
    };

    let scrollTriggers: ScrollTrigger[] = [];
    let timelines: gsap.core.Timeline[] = [];

    const initAnimation = async () => {
      await waitForPreloaderFinish();

      const sttrWrappers = document.querySelectorAll<HTMLElement>('[data-sttr-wrapper]');

      if (!sttrWrappers.length) return;

      sttrWrappers.forEach((sttrWrapper) => {
        // Kill any existing ScrollTriggers for this wrapper to prevent duplicates
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === sttrWrapper) {
            st.kill();
          }
        });

        const sttrCards = sttrWrapper.querySelectorAll<HTMLElement>('[data-sttr-card]');

        if (!sttrCards.length) return;

        // Set initial hidden state for all cards
        sttrCards.forEach((sttrCard) => {
          gsap.set(sttrCard, from);
        });

        // Create timeline
        const tl = gsap.timeline({ paused: true });

        // Convert NodeList to Array for stagger
        const cardsArray = Array.from(sttrCards);

        tl.fromTo(
          cardsArray,
          from,
          {
            ...to,
            stagger: stagger,
          },
          position
        );

        timelines.push(tl);

        // Create ScrollTrigger
        const scrollTrigger = ScrollTrigger.create({
          trigger: sttrWrapper,
          start: start,
          end: end,
          animation: tl,
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
          // markers: true, // Uncomment for debugging
        });

        scrollTriggers.push(scrollTrigger);
      });

      // Refresh ScrollTrigger in case of layout shifts
      ScrollTrigger.refresh();
    };

    initAnimation();

    // Cleanup on unmount
    return () => {
      scrollTriggers.forEach((st) => st.kill());
      timelines.forEach((tl) => tl.kill());
      scrollTriggers = [];
      timelines = [];
    };
  }, [waitForPreloader, from, to, stagger, position, start, end]);
}

