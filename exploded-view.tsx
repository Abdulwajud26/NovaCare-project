import { Check } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import heart from "@/assets/glass-heart.webp";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Stacked at the start of the section, apart through the middle, together again at the end. */
function separation(progress: number) {
  return Math.min(ease(clamp01((progress - 0.02) / 0.4)), ease(clamp01((0.98 - progress) / 0.3)));
}

function Layer({
  index,
  label,
  note,
  side,
  plate,
  edge,
  children,
  above,
}: {
  index: number;
  label: string;
  note: string;
  side: "left" | "right";
  plate: string;
  edge: string;
  children: ReactNode;
  above?: ReactNode;
}) {
  return (
    <li className="exploded-layer" style={{ "--i": index } as CSSProperties}>
      <div
        aria-hidden="true"
        className={`exploded-plate ${plate}`}
        style={{ "--plate-edge": edge } as CSSProperties}
      >
        {children}
      </div>
      {above}
      <div
        data-side={side}
        className="exploded-label flex items-center data-[side=left]:flex-row-reverse"
      >
        <span
          aria-hidden="true"
          className="hidden h-px w-10 bg-sage-deep sm:block lg:w-6 xl:w-14"
        />
        <span className="rounded-lg bg-card px-4 py-2 whitespace-nowrap shadow-soft sm:bg-transparent sm:shadow-none">
          <span className="block text-base leading-tight font-medium text-primary sm:text-xl">
            {label}
          </span>
          <span className="hidden text-sm text-muted-foreground sm:block lg:hidden xl:block">
            {note}
          </span>
        </span>
      </div>
    </li>
  );
}

export function ExplodedView() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.style.setProperty("--e", "1");
      return;
    }

    let frame = 0;
    let last = 0;
    let current = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - last) / 1000, 0.05);
      last = now;
      const box = section.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      const target = separation(clamp01(-box.top / travel));
      current += (target - current) * (1 - Math.exp(-elapsed * 6));
      if (Math.abs(target - current) < 0.0005) current = target;
      stage.style.setProperty("--e", current.toFixed(4));
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry?.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    observer.observe(section);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="layers-title"
      className="relative h-[260svh] motion-reduce:h-auto motion-reduce:py-24"
    >
      <div className="sticky top-0 flex h-svh items-center pt-20 motion-reduce:static motion-reduce:h-auto">
        <div className="page-width grid items-center gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          <div className="max-w-lg">
            <h2
              id="layers-title"
              className="text-3xl leading-[1.08] font-medium tracking-tight sm:text-4xl lg:text-6xl"
            >
              Every layer of your health, together.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg lg:mt-7 lg:text-xl">
              Your heart, your vitals and your care plan sit in one record, so every doctor you meet
              sees the whole you.
            </p>
          </div>

          <ul ref={stageRef} className="exploded-stage">
            <Layer
              index={0}
              label="Your Record"
              note="One history, always current"
              side="left"
              plate="bg-primary"
              edge="oklch(0.31 0.05 195)"
            >
              <div className="flex h-full flex-col justify-end gap-[1.2em] p-[2.6em]">
                <div className="h-[0.9em] w-2/3 rounded-full bg-primary-foreground/25" />
                <div className="h-[0.9em] w-1/2 rounded-full bg-primary-foreground/25" />
                <div className="h-[0.9em] w-4/5 rounded-full bg-primary-foreground/25" />
              </div>
            </Layer>

            <Layer
              index={1}
              label="Care Plan"
              note="Clear next steps"
              side="right"
              plate="bg-card"
              edge="oklch(0.89 0.02 183)"
            >
              <div className="flex h-full flex-col justify-center gap-[1.7em] p-[2.8em]">
                {["w-4/5", "w-3/5", "w-2/3", "w-1/2"].map((line, index) => (
                  <div key={line} className="flex items-center gap-[1.3em]">
                    <span
                      className={`grid size-[2.8em] shrink-0 place-items-center rounded-full ${index < 3 ? "bg-primary text-primary-foreground" : "border border-sage-deep"}`}
                    >
                      {index < 3 && <Check className="size-[1.7em]" strokeWidth={2.5} />}
                    </span>
                    <span className="grow">
                      <span className={`block h-[1em] rounded-full bg-sage-deep/45 ${line}`} />
                    </span>
                  </div>
                ))}
              </div>
            </Layer>

            <Layer
              index={2}
              label="Vitals"
              note="Read at every visit"
              side="left"
              plate="bg-secondary/95"
              edge="oklch(0.84 0.03 182)"
            >
              <div className="relative h-full text-primary">
                <span className="absolute top-[3.1em] left-[0.7em] text-[3.8em] leading-none font-medium">
                  72
                </span>
                <svg
                  viewBox="0 0 220 90"
                  fill="none"
                  className="absolute right-[1.8em] bottom-[1.6em] w-[23.5em]"
                >
                  <path
                    d="M0 50H50l10-14 12 14h14l8 12 14-58 14 78 10-32h16l12-16 12 16H220"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pulse-line"
                  />
                </svg>
              </div>
            </Layer>

            <Layer
              index={3}
              label="Heart"
              note="Rhythm and strength"
              side="right"
              plate="bg-card/85"
              edge="oklch(0.9 0.018 183)"
              above={
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 w-[calc(var(--s)*0.74)] -translate-x-1/2"
                  style={{ bottom: "calc(var(--s) * -0.1)" }}
                >
                  <img
                    src={heart}
                    alt=""
                    width={555}
                    height={560}
                    loading="lazy"
                    className="heartbeat w-full origin-bottom"
                  />
                </div>
              }
            >
              <div className="relative h-full">
                <span className="absolute inset-[3em] rounded-full border border-sage-deep/60" />
                <span className="absolute inset-[6.5em] rounded-full border border-sage-deep/60 bg-secondary" />
                <span className="absolute inset-[9.5em] rounded-full bg-primary/25 blur-[1.2em]" />
              </div>
            </Layer>
          </ul>
        </div>
      </div>
    </section>
  );
}
