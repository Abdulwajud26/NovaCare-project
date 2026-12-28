import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import welcome from "@/assets/doctor-welcome.webp";
import { BookButton } from "@/components/site/book-button";
import { ExplodedView } from "@/components/site/exploded-view";
import { Logo } from "@/components/site/logo";
import { ParticlePortrait } from "@/components/site/particle-portrait";
import { Reveal } from "@/components/site/reveal";
import { Services } from "@/components/site/services";
import { SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";
import { CONTACT, DOCTORS, NAV_LINKS, STATS, STEPS, TESTIMONIALS } from "@/lib/site";

const TITLE = "NovaCare | Healthcare that feels human";
const DESCRIPTION =
  "Book a doctor, get video consultations, and manage your health in one calm place.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <ExplodedView />
        <Doctors />
        <About />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="page-width grid items-center gap-14 pt-10 pb-20 md:pt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-28">
      <div>
        <h1 className="rise-in text-[clamp(3.25rem,7.2vw,6rem)] leading-[0.98] font-medium tracking-[-0.035em]">
          Healthcare that feels human.
        </h1>
        <p
          className="rise-in mt-7 max-w-lg text-xl leading-relaxed text-muted-foreground md:mt-9 md:text-2xl md:leading-relaxed"
          style={delay(120)}
        >
          Book a doctor, get video consultations, and manage your health in one calm place.
        </p>
        <div className="rise-in mt-10 flex flex-col gap-4 sm:flex-row md:mt-12" style={delay(220)}>
          <BookButton size="xl" />
          <Button asChild variant="quiet" size="xl">
            <Link to="/" hash="doctors">
              Find a Doctor
            </Link>
          </Button>
        </div>
      </div>
      <img
        src={welcome}
        alt="A smiling NovaCare doctor in a white coat, standing in soft daylight"
        width={960}
        height={1200}
        fetchPriority="high"
        className="rise-in aspect-[4/5] w-full rounded-lg object-cover shadow-soft lg:max-h-[calc(100svh-9rem)] lg:min-h-[30rem]"
        style={delay(80)}
      />
    </section>
  );
}

function TrustBar() {
  return (
    <section aria-label="NovaCare in numbers" className="page-width">
      <Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 border-y border-border py-12 md:grid-cols-4 md:py-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1.5 text-center">
              <dt className="text-lg text-muted-foreground">{stat.label}</dt>
              <dd className="text-5xl font-light tracking-tight text-primary md:text-6xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="scroll-mt-20 py-24 md:py-36">
      <div className="page-width">
        <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
            Doctors who take the time.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:justify-self-end md:text-xl">
            Specialists who listen first, explain clearly and stay with you after the visit.
          </p>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-6">
          {DOCTORS.map((doctor, index) => (
            <li key={doctor.name}>
              <Reveal delay={index * 100} className="flex h-full flex-col">
                <img
                  src={doctor.photo}
                  alt={`Portrait of ${doctor.name}`}
                  width={640}
                  height={800}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-lg object-cover"
                />
                <h3 className="mt-5 text-lg leading-snug font-medium tracking-tight md:text-2xl">
                  {doctor.name}
                </h3>
                <p className="mt-1 mb-5 text-muted-foreground md:text-lg">{doctor.specialty}</p>
                <BookButton variant="quiet" doctor={doctor.name} className="mt-auto w-full">
                  Book
                </BookButton>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 py-12 md:py-20">
      <div className="page-width grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <figure>
          <ParticlePortrait label="Portrait of Dr. Amara Okafor, drawn in thousands of small dots" />
          <figcaption className="mt-4 text-muted-foreground motion-reduce:hidden">
            <span className="pointer-coarse:hidden">Move across the portrait.</span>
            <span className="hidden pointer-coarse:inline">
              Glide a finger across the portrait.
            </span>
          </figcaption>
        </figure>
        <Reveal>
          <h2 className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
            Made of many small moments of care.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
            Dr. Amara Okafor leads our medical team with one simple belief: people heal better when
            they feel heard. So visits here are longer, rooms are quieter, and nobody leaves with an
            unanswered question.
          </p>
          <p className="mt-10 text-2xl font-medium tracking-tight text-primary">Dr. Amara Okafor</p>
          <p className="mt-1 text-lg text-muted-foreground">Medical Director</p>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="steps-title" className="py-24 md:py-36">
      <div className="page-width">
        <Reveal>
          <h2
            id="steps-title"
            className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl"
          >
            Three easy steps.
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 140}>
                <div aria-hidden="true" className="flex items-center gap-6">
                  <span className="text-7xl leading-none font-light text-sage-deep md:text-8xl">
                    {index + 1}
                  </span>
                  {index < STEPS.length - 1 && (
                    <span className="hidden h-px grow bg-border md:block" />
                  )}
                </div>
                <h3 className="mt-6 text-2xl font-medium tracking-tight md:mt-8 md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-lg leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section aria-labelledby="stories-title" className="page-width">
      <div className="rounded-lg bg-secondary px-7 py-16 md:px-14 md:py-24">
        <Reveal>
          <h2
            id="stories-title"
            className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl"
          >
            In our patients’ words.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-3 md:gap-10 lg:gap-16">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 120}>
              <figure className="flex h-full flex-col">
                <blockquote className="text-xl leading-relaxed text-primary lg:text-2xl lg:leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-7 md:mt-auto md:pt-10">
                  <span className="block text-lg font-medium text-primary">{item.name}</span>
                  <span className="text-muted-foreground">{item.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 pt-24 md:pt-36">
      <div className="page-width">
        <Reveal className="grid gap-14 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-28">
          <div>
            <h2 className="text-5xl leading-[1.02] font-medium tracking-tight md:text-7xl">
              We’re here when you need us.
            </h2>
            <BookButton size="xl" className="mt-10 w-full sm:w-auto" />
          </div>
          <address className="flex flex-col gap-7 text-xl text-primary not-italic lg:justify-end lg:text-2xl">
            <a
              href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
              className="w-fit underline-offset-8 hover:underline"
            >
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="w-fit break-all underline-offset-8 hover:underline"
            >
              {CONTACT.email}
            </a>
          </address>
        </Reveal>
        <div className="flex flex-col gap-8 border-t border-border py-10 md:flex-row md:items-center md:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                className="py-1 text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-muted-foreground">
            In an emergency, call your local emergency number.
          </p>
        </div>
      </div>
    </footer>
  );
}
