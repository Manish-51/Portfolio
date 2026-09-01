import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "../../lib/gsapConfig";
import { useAssetPreloader } from "../../hooks/useAssetPreloader";

interface LoadingScreenProps {
  onFinished: () => void;
}

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
  isTextParticle: boolean;
  barIndex?: number;
}

export default function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const { progress: realProgress, isComplete } = useAssetPreloader();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const statusLabelRef = useRef<HTMLSpanElement>(null);
  const infoGroupRef = useRef<HTMLDivElement>(null);
  const hasExited = useRef(false);
  const startTimeRef = useRef<number>(performance.now());
  const [isSkipped, setIsSkipped] = useState(false);

  // Check sessionStorage for repeat visit in the same session
  const [isRepeatVisit, setIsRepeatVisit] = useState(false);
  useEffect(() => {
    try {
      const visited = sessionStorage.getItem("portfolio_visited");
      if (visited) {
        setIsRepeatVisit(true);
      } else {
        sessionStorage.setItem("portfolio_visited", "true");
      }
    } catch {
      // sessionStorage might be restricted
    }
  }, []);

  const handleFinish = useCallback(() => {
    if (hasExited.current) return;
    hasExited.current = true;
    const el = containerRef.current;
    if (el) {
      gsap.to(el, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: onFinished,
      });
    } else {
      onFinished();
    }
  }, [onFinished]);

  const handleSkip = useCallback(() => {
    if (hasExited.current) return;
    setIsSkipped(true);
    handleFinish();
  }, [handleFinish]);

  // Keyboard shortcut for Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip]);

  // Main canvas particle choreography and render loop
  useEffect(() => {
    if (isSkipped) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If reduced motion or repeat visit, we can speed through or show static
    if (reducedMotion || isRepeatVisit) {
      const timer = setTimeout(() => {
        handleFinish();
      }, isRepeatVisit ? 1000 : 2500);
      return () => clearTimeout(timer);
    }

    let width = (canvas.width = window.innerWidth * Math.min(window.devicePixelRatio, 2));
    let height = (canvas.height = window.innerHeight * Math.min(window.devicePixelRatio, 2));

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 900 : 1800;

    let particles: Particle[] = [];
    let textTargetPoints: { x: number; y: number }[] = [];
    let fontsReady = false;

    // Sample text pixels from an offscreen canvas
    const sampleTextPoints = () => {
      const offCanvas = document.createElement("canvas");
      const offCtx = offCanvas.getContext("2d");
      if (!offCtx) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      offCanvas.width = w;
      offCanvas.height = h;

      offCtx.fillStyle = "#000000";
      offCtx.fillRect(0, 0, w, h);

      offCtx.fillStyle = "#ffffff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";

      const fontSize = w < 640 ? Math.min(w * 0.11, 48) : Math.min(w * 0.075, 84);
      
      if (isMobile) {
        // Stack MANISH above MAITI on narrow screens
        offCtx.font = `900 ${fontSize}px "font-display", sans-serif`;
        offCtx.fillText("MANISH", w / 2, h / 2 - fontSize * 0.65);
        offCtx.fillText("MAITI", w / 2, h / 2 + fontSize * 0.65);
      } else {
        offCtx.font = `900 ${fontSize}px "font-display", sans-serif`;
        offCtx.fillText("MANISH MAITI", w / 2, h / 2);
      }

      const imgData = offCtx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const points: { x: number; y: number }[] = [];
      const step = isMobile ? 3 : 4;

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const index = (y * w + x) * 4;
          if (data[index] > 128) {
            points.push({
              x: x * Math.min(window.devicePixelRatio, 2),
              y: y * Math.min(window.devicePixelRatio, 2),
            });
          }
        }
      }

      // Shuffle points so particle assignment looks organic
      for (let i = points.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [points[i], points[j]] = [points[j], points[i]];
      }

      textTargetPoints = points;
    };

    const initParticles = () => {
      particles = [];
      const w = canvas.width;
      const h = canvas.height;

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const isGold = Math.random() < 0.15;
        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          targetX: x,
          targetY: y,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          size: Math.random() * 1.5 + 0.8,
          baseSize: Math.random() * 1.5 + 0.8,
          color: isGold ? "#F8CD71" : "#38BDF8",
          alpha: Math.random() * 0.6 + 0.4,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.01,
          isTextParticle: false,
        });
      }
    };

    initParticles();

    if (document.fonts) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        sampleTextPoints();
      });
    } else {
      setTimeout(() => {
        fontsReady = true;
        sampleTextPoints();
      }, 200);
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth * Math.min(window.devicePixelRatio, 2);
      height = canvas.height = window.innerHeight * Math.min(window.devicePixelRatio, 2);
      if (fontsReady) sampleTextPoints();
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    const render = () => {
      const now = performance.now();
      const elapsed = (now - startTimeRef.current) / 1000; // seconds

      // Displayed progress = min(real progress, elapsed time / 3.2s)
      const timeBasedProgress = Math.min(100, (elapsed / 3.2) * 100);
      const currentRealPct = realProgress;
      const displayedProgress = Math.min(currentRealPct, timeBasedProgress);

      if (counterRef.current) {
        counterRef.current.textContent = String(Math.floor(displayedProgress)).padStart(2, "0");
      }

      // Storyboard labels
      if (statusLabelRef.current) {
        if (displayedProgress < 35) {
          statusLabelRef.current.textContent = "COLLECTING";
        } else if (displayedProgress < 70) {
          statusLabelRef.current.textContent = "ANALYZING";
        } else {
          statusLabelRef.current.textContent = "INSIGHT FOUND";
        }
      }

      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const dpr = Math.min(window.devicePixelRatio, 2);
      const wLogical = canvas.width / dpr;
      const hLogical = canvas.height / dpr;

      if (displayedProgress < 35) {
        // Phase 1: 0-35% - Particles drift randomly
        const t = elapsed;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.speed;
          p.x += Math.sin(p.phase + t) * 0.4 + p.vx;
          p.y += Math.cos(p.phase + t) * 0.4 + p.vy;

          // Wrap around screen
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.7;
          ctx.shadowBlur = 6;
          ctx.shadowColor = p.color;
          ctx.fill();
        }
      } else if (displayedProgress < 70) {
        // Phase 2: 35-70% - 7 rising bar chart columns + gold trend line
        const pNorm = (displayedProgress - 35) / 35; // 0 to 1
        const numCols = 7;
        const chartWidth = Math.min(wLogical * 0.6, 500);
        const colWidth = chartWidth / numCols;
        const startX = (wLogical - chartWidth) / 2;
        const maxBarHeight = hLogical * 0.28;
        const baselineY = hLogical * 0.62;

        // Heights for 7 columns (simulated financial/data metrics)
        const colHeights = [0.45, 0.65, 0.50, 0.80, 0.70, 0.95, 0.85];

        // Draw trend line across their tops
        ctx.beginPath();
        ctx.strokeStyle = "#F8CD71";
        ctx.lineWidth = 2 * dpr;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#F8CD71";

        const trendPoints: { x: number; y: number }[] = [];

        for (let c = 0; c < numCols; c++) {
          const cx = startX + c * colWidth + colWidth / 2;
          const targetH = maxBarHeight * colHeights[c] * Math.min(1, pNorm * 1.3);
          const cy = baselineY - targetH;
          trendPoints.push({ x: cx * dpr, y: cy * dpr });
        }

        if (trendPoints.length > 0) {
          ctx.moveTo(trendPoints[0].x, trendPoints[0].y);
          for (let c = 1; c < trendPoints.length; c++) {
            ctx.lineTo(trendPoints[c].x, trendPoints[c].y);
          }
          ctx.stroke();
        }

        // Distribute particles into 7 columns
        const particlesPerCol = Math.floor(particles.length / numCols);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const c = Math.min(numCols - 1, Math.floor(i / particlesPerCol));
          const cx = startX + c * colWidth + colWidth / 2;
          const currentBarH = maxBarHeight * colHeights[c] * Math.min(1, pNorm * 1.3);
          const barTopY = baselineY - currentBarH;

          // Target position inside column c
          const relX = (i % particlesPerCol) / particlesPerCol;
          const targetX = (cx + (relX - 0.5) * (colWidth * 0.7)) * dpr;
          const targetY = (barTopY + Math.random() * currentBarH) * dpr;

          // Lerp towards target
          p.x += (targetX - p.x) * 0.08;
          p.y += (targetY - p.y) * 0.08;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
          ctx.fillStyle = c === 5 || c === 6 ? "#F8CD71" : p.color;
          ctx.globalAlpha = p.alpha * 0.85;
          ctx.shadowBlur = 8;
          ctx.shadowColor = ctx.fillStyle;
          ctx.fill();
        }
      } else {
        // Phase 3: 70-100% - Particles flow into "MANISH MAITI"
        const pNorm = (displayedProgress - 70) / 30; // 0 to 1
        const hasPoints = textTargetPoints.length > 0;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (hasPoints) {
            const target = textTargetPoints[i % textTargetPoints.length];
            p.targetX = target.x;
            p.targetY = target.y;

            // Ease towards target
            const ease = 0.08 + pNorm * 0.05;
            p.x += (p.targetX - p.x) * ease;
            p.y += (p.targetY - p.y) * ease;
          } else {
            // Fallback grid if points not ready
            p.x += (canvas.width / 2 - p.x) * 0.05;
            p.y += (canvas.height / 2 - p.y) * 0.05;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, (p.size * 0.9 + (1 - pNorm) * 0.5) * dpr, 0, Math.PI * 2);
          // Transition particle color to crisp white / bright blue as they form the name
          ctx.fillStyle = pNorm > 0.85 ? "#ffffff" : p.color;
          ctx.globalAlpha = Math.min(1, p.alpha + pNorm * 0.3);
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#38BDF8";
          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [realProgress, isSkipped, isRepeatVisit, handleFinish]);

  // Phase 4: At 100% and isComplete, fade in subtitle, hold 0.8s, then wipe screen and call onFinished
  useEffect(() => {
    if (isComplete && !hasExited.current && !isSkipped) {
      const infoEl = infoGroupRef.current;
      const tl = gsap.timeline({
        onComplete: () => {
          handleFinish();
        },
      });

      if (infoEl) {
        tl.fromTo(
          infoEl,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        ).to({}, { duration: 0.8 }); // hold 0.8s
      } else {
        tl.to({}, { duration: 1.4 });
      }

      return () => {
        tl.kill();
      };
    }
  }, [isComplete, isSkipped, handleFinish]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#050608]"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="status"
      aria-live="polite"
      aria-label="Loading Manish Maiti portfolio, Data Analyst and Business Intelligence Developer"
    >
      {/* Canvas for cinematic particle storyboard */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />

      {/* Subtle radial background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.08), transparent 60%), radial-gradient(circle at 50% 90%, rgba(248,205,113,0.05), transparent 40%)",
        }}
        aria-hidden
      />

      {/* Skip Button (Accessibility & UX) */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 z-30 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white/70 backdrop-blur-md transition-all duration-200 hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
        aria-label="Skip loading screen"
      >
        Skip [Esc]
      </button>

      {/* Bottom HUD: Monospace label + two-digit percentage */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex flex-col items-center gap-3 px-6">
        {/* Phase 4 Subtitle revealed at 100% */}
        <div
          ref={infoGroupRef}
          className="text-center opacity-0 font-display text-xs sm:text-sm uppercase tracking-[0.25em] text-sky-200/90 mb-2"
          style={{ textShadow: "0 0 16px rgba(56,189,248,0.4)" }}
        >
          Data Analyst • Business Intelligence • Power BI Developer
        </div>

        <div className="flex items-center gap-4 font-mono tracking-widest text-xs uppercase text-white/70">
          <span ref={statusLabelRef} className="text-sky-400 font-semibold">
            COLLECTING
          </span>
          <span className="text-white/20">•</span>
          <div className="flex items-baseline gap-0.5 text-white">
            <span ref={counterRef} className="text-sm font-bold tabular-nums">
              00
            </span>
            <span className="text-[10px] text-white/50">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
