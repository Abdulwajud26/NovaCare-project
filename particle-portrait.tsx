import { useEffect, useRef, useState } from "react";

import portrait from "@/assets/portrait-particles.webp";
import { startParticlePortrait } from "@/lib/particle-portrait";

export function ParticlePortrait({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      stop = startParticlePortrait(canvas, image, {
        still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        onLost: () => setPlain(true),
      });
      if (!stop) setPlain(true);
    };
    image.onerror = () => setPlain(true);
    image.src = portrait;
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="relative aspect-[8/9] w-full overflow-hidden rounded-lg bg-secondary">
      {plain ? (
        <img
          src={portrait}
          alt={label}
          className="absolute inset-0 size-full object-contain object-bottom"
        />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full touch-pan-y"
        />
      )}
    </div>
  );
}
