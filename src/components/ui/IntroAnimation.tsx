
"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  size: number;
};

export default function IntroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setFinished(true);
      return;
    }

    let animationFrame = 0;
    let startTime = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const particleCount = 1300;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");

      if (!offCtx) return;

      offscreen.width = 1000;
      offscreen.height = 220;

      offCtx.fillStyle = "#ffffff";
      offCtx.font = "bold 112px Arial";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillText("Arul Selvam", 500, 110);

      const image = offCtx.getImageData(
        0,
        0,
        offscreen.width,
        offscreen.height
      );

      const points: { x: number; y: number }[] = [];

      for (let y = 0; y < offscreen.height; y += 4) {
        for (let x = 0; x < offscreen.width; x += 4) {
          const alpha = image.data[(y * offscreen.width + x) * 4 + 3];

          if (alpha > 128) {
            points.push({ x, y });
          }
        }
      }

      const scale = Math.min(width / 1150, 1);
      const centerX = width / 2;
      const centerY = height / 2;

      particles = Array.from({ length: particleCount }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const vertical = Math.random() * 2 - 1;
        const radius = 145;

        const target = points[i % points.length];

        return {
          x: Math.cos(angle) * radius * Math.sqrt(1 - vertical * vertical),
          y: vertical * radius,
          z: Math.sin(angle) * radius,
          targetX: (target.x - 500) * scale + centerX,
          targetY: (target.y - 110) * scale + centerY,
          size: Math.random() * 1.5 + 0.7,
        };
      });
    };

    const drawSphere = (time: number) => {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(145, width * 0.32);
      const rotation = time * 0.45;

      ctx.strokeStyle = "rgba(197, 208, 220, 0.32)";
      ctx.lineWidth = 0.7;

      for (let lat = -75; lat <= 75; lat += 15) {
        ctx.beginPath();

        for (let lon = 0; lon <= 360; lon += 4) {
          const phi = (lat * Math.PI) / 180;
          const theta = (lon * Math.PI) / 180 + rotation;

          const x = radius * Math.cos(phi) * Math.cos(theta);
          const y = radius * Math.sin(phi);
          const z = radius * Math.cos(phi) * Math.sin(theta);

          const scale = 450 / (450 + z);
          const px = centerX + x * scale;
          const py = centerY + y * scale;

          if (lon === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        ctx.stroke();
      }

      for (let lon = 0; lon < 180; lon += 20) {
        ctx.beginPath();

        for (let lat = -90; lat <= 90; lat += 3) {
          const phi = (lat * Math.PI) / 180;
          const theta = (lon * Math.PI) / 180 + rotation;

          const x = radius * Math.cos(phi) * Math.cos(theta);
          const y = radius * Math.sin(phi);
          const z = radius * Math.cos(phi) * Math.sin(theta);

          const scale = 450 / (450 + z);

          const px = centerX + x * scale;
          const py = centerY + y * scale;

          if (lat === -90) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        ctx.stroke();
      }
    };

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const elapsed = (timestamp - startTime) / 1000;

      ctx.clearRect(0, 0, width, height);

      if (elapsed < 2.5) {
        drawSphere(elapsed);
      }

      const centerX = width / 2;
      const centerY = height / 2;

      particles.forEach((particle) => {
        const angle = elapsed * 0.8;
        const rotatedX =
          particle.x * Math.cos(angle) - particle.z * Math.sin(angle);
        const rotatedZ =
          particle.x * Math.sin(angle) + particle.z * Math.cos(angle);

        let x = centerX + rotatedX;
        let y = centerY + particle.y;

        if (elapsed > 2.5) {
          const progress = Math.min((elapsed - 2.5) / 2.2, 1);
          const ease = 1 - Math.pow(1 - progress, 3);

          const scatter = Math.max(0, 1 - progress * 1.7);
          const scatterX = Math.sin(particle.x * 0.08 + elapsed) * 180;
          const scatterY = Math.cos(particle.y * 0.08 + elapsed) * 150;

          x =
            centerX +
            rotatedX * scatter +
            scatterX * (1 - scatter) +
            (particle.targetX - centerX) * ease;

          y =
            centerY +
            particle.y * scatter +
            scatterY * (1 - scatter) +
            (particle.targetY - centerY) * ease;
        }

        const opacity =
          elapsed < 2.5
            ? 0.65
            : Math.min(1, (elapsed - 2.5) / 0.8);

        ctx.fillStyle = `rgba(225, 233, 241, ${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (elapsed > 6.5) {
        setFinished(true);
        return;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    createParticles();

    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (finished) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#0b0d10]">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <button
        onClick={() => setFinished(true)}
        className="absolute bottom-8 right-8 rounded-full border border-white/20 px-5 py-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        Skip intro →
      </button>
    </div>
  );
}
