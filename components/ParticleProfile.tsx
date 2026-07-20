"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

type Particle = {
  homeX: number;
  homeY: number;
  scatterX: number;
  scatterY: number;
  red: number;
  green: number;
  blue: number;
  alpha: number;
};

const TRANSITION_MS = 480;
const IDLE_OPACITY = 0.1;
const MAX_PARTICLES = 2400;
const EFFECT_QUERY = "(min-width: 768px) and (hover: hover) and (pointer: fine)";

const subscribeToEffectSupport = (onChange: () => void) => {
  const hoverQuery = window.matchMedia(EFFECT_QUERY);
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  hoverQuery.addEventListener("change", onChange);
  motionQuery.addEventListener("change", onChange);

  return () => {
    hoverQuery.removeEventListener("change", onChange);
    motionQuery.removeEventListener("change", onChange);
  };
};

const getEffectSupportSnapshot = () =>
  window.matchMedia(EFFECT_QUERY).matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerEffectSupportSnapshot = () => false;

const easeInOut = (value: number) =>
  value < 0.5
    ? 2 * value * value
    : 1 - Math.pow(-2 * value + 2, 2) / 2;

export default function ParticleProfile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const progressRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const pointerInsideRef = useRef(false);
  const supportsEffect = useSyncExternalStore(
    subscribeToEffectSupport,
    getEffectSupportSnapshot,
    getServerEffectSupportSnapshot,
  );
  const [canvasReady, setCanvasReady] = useState(false);

  const draw = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    const particleOpacity = IDLE_OPACITY + (1 - IDLE_OPACITY) * progress;

    for (const particle of particlesRef.current) {
      const x = particle.scatterX + (particle.homeX - particle.scatterX) * progress;
      const y = particle.scatterY + (particle.homeY - particle.scatterY) * progress;

      context.fillStyle = `rgba(${particle.red}, ${particle.green}, ${particle.blue}, ${(particle.alpha / 255) * particleOpacity})`;
      context.beginPath();
      context.arc(x, y, 1.35, 0, Math.PI * 2);
      context.fill();
    }
  }, []);

  const animateTo = useCallback(
    (target: number) => {
      if (!supportsEffect || !canvasReady) return;

      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      const start = progressRef.current;
      const distance = Math.abs(target - start);
      if (distance === 0) return;

      const startedAt = performance.now();
      const duration = Math.max(180, TRANSITION_MS * distance);

      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - startedAt) / duration);
        const nextProgress = start + (target - start) * easeInOut(elapsed);
        progressRef.current = nextProgress;
        draw(nextProgress);

        if (elapsed < 1) {
          animationFrameRef.current = requestAnimationFrame(tick);
        } else {
          progressRef.current = target;
          animationFrameRef.current = null;
        }
      };

      animationFrameRef.current = requestAnimationFrame(tick);
    },
    [canvasReady, draw, supportsEffect],
  );

  useEffect(() => {
    if (!supportsEffect) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;
    const sourceImage = new window.Image();

    const buildParticles = () => {
      if (cancelled || !sourceImage.complete || !sourceImage.naturalWidth) return;

      const width = Math.max(1, Math.round(container.clientWidth));
      const height = Math.max(1, Math.round(container.clientHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const samplingCanvas = document.createElement("canvas");
      samplingCanvas.width = width;
      samplingCanvas.height = height;
      const samplingContext = samplingCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      if (!samplingContext) return;

      const scale = Math.max(
        width / sourceImage.naturalWidth,
        height / sourceImage.naturalHeight,
      );
      const drawnWidth = sourceImage.naturalWidth * scale;
      const drawnHeight = sourceImage.naturalHeight * scale;
      const offsetX = (width - drawnWidth) / 2;

      samplingContext.drawImage(
        sourceImage,
        offsetX,
        0,
        drawnWidth,
        drawnHeight,
      );

      const pixels = samplingContext.getImageData(0, 0, width, height).data;
      const gap = Math.max(5, Math.ceil(Math.sqrt((width * height) / MAX_PARTICLES)));
      const particles: Particle[] = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const pixelIndex = (y * width + x) * 4;
          const alpha = pixels[pixelIndex + 3];
          if (alpha < 24) continue;

          const red = pixels[pixelIndex];
          const green = pixels[pixelIndex + 1];
          const blue = pixels[pixelIndex + 2];
          const gray = Math.round(red * 0.299 + green * 0.587 + blue * 0.114);
          const angle = Math.random() * Math.PI * 2;
          const distance = 18 + Math.random() * Math.min(width, height) * 0.3;

          particles.push({
            homeX: x,
            homeY: y,
            scatterX: x + Math.cos(angle) * distance,
            scatterY: y + Math.sin(angle) * distance,
            red: gray,
            green: gray,
            blue: gray,
            alpha,
          });
        }
      }

      particlesRef.current = particles;
      progressRef.current = pointerInsideRef.current ? 1 : 0;
      draw(progressRef.current);
      setCanvasReady(true);
    };

    sourceImage.onload = buildParticles;
    sourceImage.src = "/profile.jpg";

    const resizeObserver = new ResizeObserver(buildParticles);
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      sourceImage.onload = null;
      resizeObserver.disconnect();
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [draw, supportsEffect]);

  const effectActive = supportsEffect && canvasReady;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[2rem]"
      onMouseMove={() => {
        if (pointerInsideRef.current) return;
        pointerInsideRef.current = true;
        animateTo(1);
      }}
      onMouseLeave={() => {
        pointerInsideRef.current = false;
        animateTo(0);
      }}
    >
      <Image
        src="/profile.jpg"
        alt="Portrait of Angelo Lantican"
        fill
        preload
        sizes="(max-width: 767px) 20rem, 32rem"
        className={`object-cover object-top grayscale transition-opacity duration-200 ${effectActive ? "opacity-0" : "opacity-100"}`}
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-200 ${effectActive ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
