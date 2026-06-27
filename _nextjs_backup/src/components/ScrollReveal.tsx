"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number; // Delay in milliseconds before animating
  durationMs?: number; // Transition duration in milliseconds
  distancePx?: number; // Starting Y offset distance in pixels
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  delayMs = 0,
  durationMs = 800,
  distancePx = 30,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once it has revealed, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before it hits the viewport fold
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  const styles = {
    transitionDuration: `${durationMs}ms`,
    transitionDelay: `${delayMs}ms`,
    transform: isVisible ? "translateY(0)" : `translateY(${distancePx}px)`,
    opacity: isVisible ? 1 : 0,
  };

  return (
    <div
      ref={elementRef}
      style={styles}
      className={`transition-all ease-out will-change-[transform,opacity] ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
