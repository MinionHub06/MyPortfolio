"use client";
import { useEffect, useRef, useState } from "react";

export default function GlideBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDarkRef = useRef(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      isDarkRef.current = dark;
      setIsDark(dark);
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0;
    let H = 0;

    const layers = [
      { color: [255, 160, 180], r: 0.65, cx: 0.2, cy: 0.2, ax: 0.35, ay: 0.3, speed: 0.00012, phase: 0.0 },
      { color: [130, 220, 160], r: 0.6, cx: 0.75, cy: 0.15, ax: 0.28, ay: 0.35, speed: 0.00009, phase: 1.2 },
      { color: [255, 220, 100], r: 0.55, cx: 0.85, cy: 0.75, ax: 0.32, ay: 0.28, speed: 0.00011, phase: 2.5 },
      { color: [180, 130, 255], r: 0.58, cx: 0.2, cy: 0.8, ax: 0.3, ay: 0.33, speed: 0.0001, phase: 3.8 },
      { color: [100, 200, 240], r: 0.5, cx: 0.55, cy: 0.5, ax: 0.25, ay: 0.28, speed: 0.00013, phase: 5.0 },
    ];

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = W;
      canvas!.height = H;
    }

    let t = 0;

    function tick() {
      t++;
      const dark = isDarkRef.current;
      ctx!.clearRect(0, 0, W, H);

      ctx!.fillStyle = dark ? "#08080f" : "#fff";
      ctx!.fillRect(0, 0, W, H);

      layers.forEach((layer) => {
        const angle = t * layer.speed + layer.phase;
        const x = (layer.cx + Math.sin(angle) * layer.ax) * W;
        const y = (layer.cy + Math.cos(angle * 0.7) * layer.ay) * H;
        const radius = layer.r * Math.max(W, H);
        const opacityScale = dark ? 0.35 : 0.55;
        const midOpacity = dark ? 0.12 : 0.2;

        const [r, g, b] = layer.color;
        const grad = ctx!.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, `rgba(${r},${g},${b},${opacityScale})`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${midOpacity})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

        ctx!.globalCompositeOperation = dark ? "screen" : "multiply";
        ctx!.beginPath();
        ctx!.arc(x, y, radius, 0, Math.PI * 2);
        ctx!.fillStyle = grad;
        ctx!.fill();
      });

      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = dark
        ? "rgba(8,8,15,0.35)"
        : "rgba(255,255,255,0.22)";
      ctx!.fillRect(0, 0, W, H);

      animId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
        filter: "blur(40px) saturate(1.1)",
      }}
      aria-hidden="true"
    />
  );
}
