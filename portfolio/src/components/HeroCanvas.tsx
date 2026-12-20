import { useEffect, useRef } from 'react';

interface HeroCanvasProps {
  fxActive: boolean;
}

const BOOT_CHARS = '01ABCDEF[]/:._#X$';

export function HeroCanvas({ fxActive }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = fxActive && !reducedMotion;

    let animId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const columns: { x: number; y: number; speed: number; side: 'left' | 'right' }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns.length = 0;
      const colCount = Math.max(10, Math.floor(width / 68));
      for (let i = 0; i < colCount; i++) {
        const isLeft = i % 2 === 0;
        const x = isLeft
          ? (i / colCount) * (width * 0.28)
          : width - (i / colCount) * (width * 0.28);
        columns.push({
          x,
          y: Math.random() * height,
          speed: 0.6 + Math.random() * 1.1,
          side: isLeft ? 'left' : 'right',
        });
      }
    };

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX / Math.max(1, window.innerWidth);
      mouseY = e.clientY / Math.max(1, window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize);
    if (animate) {
      window.addEventListener('mousemove', handleMouse, { passive: true });
    }

    let tick = 0;

    const drawFrame = () => {
      tick += 1;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // 1. Acid-green vertical terminal matrix streams on flanks (Ref 00:00)
      ctx.font = '700 12px "IBM Plex Mono", monospace';
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        if (animate) {
          col.y += col.speed;
          if (col.y > height + 120) col.y = -40;
        }
        for (let c = 0; c < 12; c++) {
          const charY = col.y - c * 16;
          if (charY < -20 || charY > height + 20) continue;
          const alpha = Math.max(0.06, 0.55 - c * 0.045);
          ctx.fillStyle = c === 0 ? `rgba(255, 255, 255, ${alpha})` : `rgba(181, 255, 0, ${alpha})`;
          const ch = BOOT_CHARS[(i + c + Math.floor(tick / 12)) % BOOT_CHARS.length];
          ctx.fillText(ch, col.x, charY);
        }
      }

      // 2. Concentric DedSec radar rings (Ref 00:04, 00:09, 00:17)
      const cx = width * 0.5 + (mouseX - 0.5) * 28;
      const cy = height * 0.5 + (mouseY - 0.5) * 22;
      const baseR = Math.min(width, height) * 0.36;

      const rings = [
        { r: baseR * 1.15, w: 12, color: 'rgba(101, 21, 255, 0.25)' },
        { r: baseR * 0.88, w: 8, color: 'rgba(0, 229, 255, 0.22)' },
        { r: baseR * 0.62, w: 10, color: 'rgba(255, 255, 255, 0.16)' },
        { r: baseR * 0.38, w: 4, color: 'rgba(255, 0, 168, 0.3)' },
      ];

      rings.forEach((ring, idx) => {
        const pulse = animate ? Math.sin(tick * 0.02 + idx) * 4 : 0;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(12, ring.r + pulse), 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.w;
        ctx.stroke();
      });

      // 3. Occasional subtle horizontal glitch slice across rings (Ref 00:04)
      if (animate && tick % 90 < 6) {
        const sliceY = height * 0.25 + ((tick * 37) % (height * 0.5));
        ctx.fillStyle = 'rgba(255, 0, 168, 0.14)';
        ctx.fillRect(0, sliceY, width, 4);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.18)';
        ctx.fillRect(width * 0.15, sliceY + 4, width * 0.7, 2);
      }

      if (animate) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [fxActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 'var(--z-canvas)' as unknown as number,
        pointerEvents: 'none',
      }}
    />
  );
}
