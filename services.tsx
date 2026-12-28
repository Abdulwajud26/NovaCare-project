import { Baby, Brain, HeartPulse, Stethoscope, Video } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { Reveal } from "@/components/site/reveal";

function Tooth(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 5.5C10.6 4.4 9.2 4 7.8 4 5.2 4 3.5 6 3.5 8.6c0 2 .8 3.3 1.3 5 .5 1.9.5 3.4 1 5.2.3 1.2 1 1.9 1.8 1.7 1.5-.3 1.2-5.5 4.4-5.5s2.9 5.2 4.4 5.5c.8.2 1.5-.5 1.8-1.7.5-1.8.5-3.3 1-5.2.5-1.7 1.3-3 1.3-5C20.5 6 18.8 4 16.2 4c-1.4 0-2.8.4-4.2 1.5Z" />
    </svg>
  );
}

const SERVICES: {
  title: string;
  text: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  {
    title: "General Checkup",
    text: "A full, unhurried look at how you’re doing today.",
    icon: Stethoscope,
  },
  {
    title: "Cardiology",
    text: "Heart screenings, monitoring and long-term support.",
    icon: HeartPulse,
  },
  {
    title: "Pediatrics",
    text: "Gentle care for little ones, from newborns to teens.",
    icon: Baby,
  },
  {
    title: "Mental Health",
    text: "Private, judgment-free sessions at your own pace.",
    icon: Brain,
  },
  {
    title: "Dentistry",
    text: "Comfortable cleanings, repairs and healthy smiles.",
    icon: Tooth,
  },
  {
    title: "Video Consultation",
    text: "See a doctor face to face from wherever you are.",
    icon: Video,
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 md:py-36">
      <div className="page-width">
        <Reveal className="max-w-2xl">
          <h2 className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
            Care for every part of life.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map(({ title, text, icon: Icon }, index) => (
            <Reveal key={title} delay={(index % 3) * 110}>
              <article className="flex h-full flex-col rounded-lg bg-secondary p-8 transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-soft lg:min-h-72 lg:p-10">
                <Icon aria-hidden="true" strokeWidth={1.25} className="size-10 text-primary" />
                <h3 className="mt-10 text-2xl font-medium tracking-tight lg:mt-auto">{title}</h3>
                <p className="mt-2.5 text-lg leading-relaxed text-muted-foreground">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
