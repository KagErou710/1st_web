"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

interface Sparkle {
  x: number;
  y: number;
  angle: number;
  orbitRadius: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
  vx: number;
  vy: number;
  decay: number;
}

export const IntroLoader: React.FC = () => {
  const [show, setShow] = useState(false);
  const [exit, setExit] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  // Stage 1: Check session storage on mount and decide whether to show the loader
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("seen-intro");
    if (!hasSeenIntro) {
      setShow(true);
    }
  }, []);

  // Stage 2: Initialize canvas and timeouts once the loader is mounted and the canvas is in the DOM
  useEffect(() => {
    if (!show) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let sparkles: Sparkle[] = [];
    const maxSparkles = 200;
    let centerX = canvas.width / 2;
    let centerY = canvas.height / 2;
    let exploded = false;
    let progress = 0;

    // Measure the exact position of the emblem to center the sparkles around it
    const updateCenter = () => {
      if (!canvas || !emblemRef.current) return;
      const canvasRect = canvas.getBoundingClientRect();
      const emblemRect = emblemRef.current.getBoundingClientRect();
      centerX = emblemRect.left - canvasRect.left + emblemRect.width / 2;
      centerY = emblemRect.top - canvasRect.top + emblemRect.height / 2;
    };

    // Initialize swirling particles
    const initSparkles = () => {
      sparkles = [];
      for (let i = 0; i < maxSparkles; i++) {
        const orbitRadius = Math.random() * 120 + 35;
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 0.025 + 0.01) * (Math.random() > 0.5 ? 1 : -1);
        const size = Math.random() * 2 + 0.8;
        const goldShades = [
          "rgba(255, 223, 0, ",   // Bright gold
          "rgba(212, 175, 55, ",   // Metallic gold
          "rgba(244, 227, 177, ",  // Pale gold
          "rgba(170, 134, 30, ",   // Dark gold
          "rgba(255, 255, 255, "   // White spark
        ];
        const color = goldShades[Math.floor(Math.random() * goldShades.length)];

        sparkles.push({
          x: centerX + Math.cos(angle) * orbitRadius,
          y: centerY + Math.sin(angle) * orbitRadius,
          angle,
          orbitRadius,
          speed,
          size,
          color,
          alpha: Math.random() * 0.7 + 0.3,
          vx: 0,
          vy: 0,
          decay: Math.random() * 0.01 + 0.005
        });
      }
    };

    // Calculate center coordinate and initialize
    updateCenter();
    initSparkles();

    // Call update center on load and on resize
    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      updateCenter();
      initSparkles();
    };
    window.addEventListener("resize", handleResize);

    const measureTimeout = setTimeout(updateCenter, 100);

    // Main animation loop
    const render = () => {
      // Clear with dark-luxury background trail (#020c1b equivalent)
      ctx.fillStyle = "rgba(2, 12, 27, 0.25)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      progress += 0.5;

      // Trigger explosion at progress threshold
      if (progress >= 80 && !exploded) {
        exploded = true;
        sparkles.forEach((s) => {
          const forceAngle = Math.random() * Math.PI * 2;
          const forceSpeed = Math.random() * 9 + 4;
          s.vx = Math.cos(forceAngle) * forceSpeed;
          s.vy = Math.sin(forceAngle) * forceSpeed;
          s.decay = Math.random() * 0.02 + 0.012;
        });
      }

      sparkles.forEach((s) => {
        if (!exploded) {
          s.angle += s.speed;
          const radiusMultiplier = Math.max(0.35, 1 - progress / 105);
          const currentRadius = s.orbitRadius * radiusMultiplier;
          s.x = centerX + Math.cos(s.angle) * currentRadius;
          s.y = centerY + Math.sin(s.angle) * currentRadius;
        } else {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.96;
          s.vy *= 0.96;
          s.alpha -= s.decay;
        }

        if (s.alpha > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `${s.color}${s.alpha})`;
          ctx.shadowBlur = s.size * 4;
          ctx.shadowColor = "rgba(212, 175, 55, 0.8)";
          ctx.fill();
          ctx.restore();
        }
      });

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    // Stretched timeouts for +1 second: Exit at 3000ms, Remove at 4200ms
    const exitTimeout = setTimeout(() => {
      setExit(true);
      sessionStorage.setItem("seen-intro", "true");
    }, 3000);

    const removeTimeout = setTimeout(() => {
      setShow(false);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    }, 4200);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(measureTimeout);
      clearTimeout(exitTimeout);
      clearTimeout(removeTimeout);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#020c1b] flex flex-col items-center justify-center transition-all duration-[1200ms] cubic-bezier(0.85, 0, 0.15, 1) ${
        exit ? "opacity-0 scale-[1.25] blur-3xl pointer-events-none" : "opacity-100 scale-100 blur-0"
      }`}
    >
      {/* Sparkles Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Background Gold Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Gyroscopic Brand Emblem */}
      <div
        ref={emblemRef}
        className={`relative flex items-center justify-center w-48 h-48 z-10 transition-transform duration-[1000ms] ${
          exit ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Ring 1: Outer dashed gold ring */}
        <div className="absolute w-40 h-40 rounded-full border-[1.5px] border-dashed border-gold/20 animate-gyro-cw" />
        
        {/* Ring 2: Middle gradient ring */}
        <div className="absolute w-32 h-32 rounded-full border-[2.2px] border-gold/45 border-t-transparent border-b-transparent border-l-transparent animate-gyro-ccw" />
        
        {/* Ring 3: Inner pulse ring */}
        <div className="absolute w-24 h-24 rounded-full border border-gold/15 animate-ping opacity-60" />

        {/* Central Logo Box */}
        <div className="w-14 h-14 rounded-2xl bg-navy-card border border-gold/50 flex items-center justify-center shadow-[0_0_35px_rgba(212,175,55,0.35)] animate-[pulse_1.5s_ease-in-out_infinite] z-20">
          <Sparkles className="w-6 h-6 text-gold" />
        </div>
      </div>

      <div className={`flex flex-col items-center gap-6 relative z-10 transition-all duration-[1000ms] ${exit ? "scale-75 opacity-0 blur-md" : "scale-100 opacity-100"}`}>
        {/* Text Title with sweeping metallic gold shimmer */}
        <div className="text-center flex flex-col gap-2">
          <h2 
            className="text-3.5xl font-black tracking-[0.25em] bg-clip-text text-transparent bg-gradient-to-r from-gold via-white to-gold bg-[size:200%_auto] animate-shimmer"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            WEB<span className="font-light">&</span>SYSTEM
          </h2>
          <span className="text-[10px] tracking-[0.45em] font-bold text-gold/85 uppercase">
            Global Solutions
          </span>
        </div>

        {/* Loader Progress Line */}
        <div className="w-48 h-[1.5px] bg-navy-light rounded-full overflow-hidden relative shadow-inner">
          <div className="absolute top-0 left-0 h-full bg-gold rounded-full animate-loading-progress shadow-[0_0_10px_#D4AF37]" />
        </div>
      </div>
    </div>
  );
};
export default IntroLoader;
