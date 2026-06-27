document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("intro-loader");
  if (!loader) return;

  const hasSeenIntro = sessionStorage.getItem("seen-intro");
  if (hasSeenIntro) {
    loader.style.display = "none";
    loader.remove();
    return;
  }

  // If not seen, show loader and run the script
  loader.style.display = "flex";

  const canvas = document.getElementById("intro-canvas");
  const emblem = document.getElementById("intro-emblem");
  if (!canvas || !emblem) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let sparkles = [];
  const maxSparkles = 200;
  let centerX = canvas.width / 2;
  let centerY = canvas.height / 2;
  let exploded = false;
  let progress = 0;
  let animationFrameId;

  const updateCenter = () => {
    if (!canvas || !emblem) return;
    const canvasRect = canvas.getBoundingClientRect();
    const emblemRect = emblem.getBoundingClientRect();
    centerX = emblemRect.left - canvasRect.left + emblemRect.width / 2;
    centerY = emblemRect.top - canvasRect.top + emblemRect.height / 2;
  };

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

  updateCenter();
  initSparkles();

  const handleResize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    updateCenter();
    initSparkles();
  };

  window.addEventListener("resize", handleResize);
  setTimeout(updateCenter, 100);

  const render = () => {
    ctx.fillStyle = "rgba(2, 12, 27, 0.25)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    progress += 0.5;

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

    animationRef = requestAnimationFrame(render);
  };

  let animationRef = requestAnimationFrame(render);

  // Animation timeline matches the Next.js timeouts
  setTimeout(() => {
    // Add classes for fade out, scale up, blur
    loader.classList.add("opacity-0", "scale-[1.25]", "blur-3xl", "pointer-events-none");
    emblem.classList.add("scale-0", "opacity-0");
    const labelBox = loader.querySelector(".label-box");
    if (labelBox) labelBox.classList.add("scale-75", "opacity-0", "blur-md");
    sessionStorage.setItem("seen-intro", "true");
  }, 3000);

  setTimeout(() => {
    loader.style.display = "none";
    loader.remove();
    window.removeEventListener("resize", handleResize);
    if (animationRef) cancelAnimationFrame(animationRef);
  }, 4200);
});
