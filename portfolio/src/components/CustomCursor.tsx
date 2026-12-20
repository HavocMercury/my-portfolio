import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  fxActive: boolean;
}

export function CustomCursor({ fxActive }: CustomCursorProps) {
  const reticleRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    if (!fxActive) {
      setVisible(false);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [fxActive, visible]);

  if (!fxActive || !visible) return null;

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: hoveringInteractive ? 34 : 22,
        height: hoveringInteractive ? 34 : 22,
        marginLeft: hoveringInteractive ? -17 : -11,
        marginTop: hoveringInteractive ? -17 : -11,
        border: `1.5px solid ${hoveringInteractive ? '#FF00A8' : '#00E5FF'}`,
        boxShadow: hoveringInteractive
          ? '0 0 10px rgba(255, 0, 168, 0.55)'
          : '0 0 8px rgba(0, 229, 255, 0.45)',
        pointerEvents: 'none',
        zIndex: 'var(--z-cursor)' as unknown as number,
        transition: 'width 0.12s ease, height 0.12s ease, margin 0.12s ease, border-color 0.12s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{
          width: 3,
          height: 3,
          background: hoveringInteractive ? '#B5FF00' : '#FFFFFF',
        }}
      />
    </div>
  );
}
