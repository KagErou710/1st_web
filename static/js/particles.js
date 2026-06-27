document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let animationFrameId;
  let stars = [];
  let shootingStars = [];
  const maxStars = 145;
  const connectionDistance = 75;
  const maxShootingStars = 2;
  const mouse = { x: null, y: null, radius: 130 };

  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.08;
      this.vy = (Math.random() - 0.5) * 0.08;
      this.size = Math.random() * 1.5 + 0.4;

      const colors = [
        "rgba(212, 175, 55, ",   // Gold
        "rgba(255, 255, 255, ",  // Pure White
        "rgba(244, 227, 177, ",  // Warm White
        "rgba(253, 251, 242, "   // Cream
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      this.phaseOffset = Math.random() * Math.PI * 2;
      this.twinkleSpeed = Math.random() * 0.02 + 0.01;
      this.baseAlpha = Math.random() * 0.5 + 0.35;
    }

    update(time) {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 0.8;
          this.y += (dy / dist) * force * 0.8;
        }
      }
    }

    draw(time) {
      const alpha = this.baseAlpha + Math.sin(time * this.twinkleSpeed + this.phaseOffset) * 0.25;
      const clampedAlpha = Math.max(0.1, Math.min(1, alpha));

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.colorBase}${clampedAlpha})`;

      if (this.size > 1.2) {
        ctx.save();
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = "rgba(212, 175, 55, 0.5)";
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fill();
      }
    }
  }

  const init = () => {
    stars = [];
    for (let i = 0; i < maxStars; i++) {
      stars.push(new Star());
    }

    shootingStars = [];
    for (let i = 0; i < maxShootingStars; i++) {
      shootingStars.push({
        x: 0,
        y: 0,
        length: 0,
        speed: 0,
        angle: 0,
        opacity: 0,
        active: false,
        delay: Math.random() * 300 + 100
      });
    }
  };

  const handleResize = () => {
    const parent = canvas.parentElement;
    canvas.width = parent ? parent.clientWidth : window.innerWidth;
    canvas.height = parent ? parent.clientHeight : window.innerHeight;
    init();
  };

  const parent = canvas.parentElement;
  canvas.width = parent ? parent.clientWidth : window.innerWidth;
  canvas.height = parent ? parent.clientHeight : window.innerHeight;
  init();

  window.addEventListener("resize", handleResize);

  const handleMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  };

  const handleMouseLeave = () => {
    mouse.x = null;
    mouse.y = null;
  };

  if (parent) {
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);
  }

  let frameCount = 0;

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frameCount++;

    stars.forEach((star) => {
      star.update(frameCount);
      star.draw(frameCount);
    });

    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const dx = stars[i].x - stars[j].x;
        const dy = stars[i].y - stars[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.05;
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    shootingStars.forEach((s) => {
      if (!s.active) {
        s.delay--;
        if (s.delay <= 0) {
          s.active = true;
          s.x = Math.random() * (canvas.width * 0.6) + canvas.width * 0.2;
          s.y = Math.random() * (canvas.height * 0.3);
          s.length = Math.random() * 80 + 50;
          s.speed = Math.random() * 10 + 8;
          s.angle = Math.PI * 0.75 + (Math.random() - 0.5) * 0.15;
          s.opacity = 1.0;
        }
      } else {
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        ctx.save();
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        gradient.addColorStop(0.3, `rgba(212, 175, 55, ${s.opacity * 0.6})`);
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.8;
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.restore();

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.02;

        if (s.opacity <= 0 || s.x < 0 || s.x > canvas.width || s.y > canvas.height) {
          s.active = false;
          s.delay = Math.random() * 500 + 200;
        }
      }
    });

    animationFrameId = requestAnimationFrame(animate);
  };

  animate();
});
