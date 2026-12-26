import type { Metadata } from "next";
import Image from "next/image";
import {
  Camera,
  Mic,
  PartyPopper,
  Presentation,
  Sparkles,
  Users,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { EnquiryForm } from "@/components/sections/host/EnquiryForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contact, host } from "@/lib/content";
import { paperTexture } from "@/lib/texture";

export const metadata: Metadata = {
  title: "Host in Wonder — Private Hire",
  description:
    "Host workshops, launches, talks and celebrations at Wonder, Colombo 05. Whole-venue hire from LKR 20,000 per hour.",
};

const icons: Record<string, LucideIcon> = {
  presentation: Presentation,
  sparkles: Sparkles,
  users: Users,
  mic: Mic,
  camera: Camera,
  party: PartyPopper,
};

const sectionHeading = "text-[32px] font-bold uppercase leading-[1.1] text-ink md:text-[40px]";

export default function HostPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section data-header-text="ink" style={paperTexture("#f2f0e4")} className="pt-[106px]">
          <div className="grid lg:min-h-[calc(100dvh-106px)] lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-16 md:px-10 lg:py-20 lg:pr-16">
              <Eyebrow>{host.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-[44px] font-normal leading-[1.05] text-ink md:text-[60px] xl:text-[72px]">
                {host.heading}
              </h1>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink">{host.intro}</p>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">{host.subIntro}</p>
              <p className="mt-8 text-sm font-medium uppercase tracking-[0.08em] text-olive">{host.priceNote}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#enquire">{host.ctaEnquire}</Button>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-[13px] font-medium uppercase tracking-[0.05em] text-ink transition-colors hover:border-olive hover:bg-olive hover:text-cream-text"
                >
                  <MessageCircle size={16} strokeWidth={1.75} />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="relative h-[50vh] min-h-[320px] lg:h-auto">
              <Image src={host.image} alt="The open floor at Wonder" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Event types */}
        <section data-header-text="cream" className="bg-olive py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <h2 className="text-[32px] font-bold uppercase leading-[1.1] text-cream-text md:text-[40px]">
                {host.eventTypesHeading}
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-px overflow-hidden border border-cream-text/15 bg-cream-text/15 sm:grid-cols-2 lg:grid-cols-3">
              {host.eventTypes.map((t) => {
                const Icon = icons[t.icon];
                return (
                  <li key={t.label} className="flex items-center gap-4 bg-olive px-6 py-7">
                    <Icon className="h-6 w-6 shrink-0 text-cream-text" strokeWidth={1.5} />
                    <span className="text-base font-medium text-cream-text">{t.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* The space + rates, with a moving strip of photos underneath */}
        <section data-header-text="ink" style={paperTexture("#f2f0e4")} className="overflow-hidden py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className={sectionHeading}>{host.space.heading}</h2>
              <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted">{host.space.body}</p>
              <dl className="mt-10 grid grid-cols-3 border-t border-ink/10">
                {host.space.stats.map((s) => (
                  <div key={s.label} className="border-b border-ink/10 py-5 pr-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block text-[32px] font-normal leading-none text-ink md:text-[40px]">{s.value}</span>
                      <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-muted">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className={sectionHeading}>{host.rates.heading}</h2>
              <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted">
                Whole-venue hire starts from <strong className="font-bold text-ink">LKR 20,000 per hour</strong>. Coffee,
                snacks and extras are quoted separately for each event.
              </p>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted">{host.rates.workshops}</p>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted">
                <strong className="font-bold text-ink">When:</strong> {host.rates.when}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 md:mt-14" aria-label="Photos of Wonder">
            <ul className="marquee-track flex w-max gap-3" style={{ "--marquee-duration": "60s" } as React.CSSProperties}>
              {[...host.marquee, ...host.marquee].map((src, i) => (
                <li
                  key={`${src}-${i}`}
                  aria-hidden={i >= host.marquee.length || undefined}
                  className="relative h-[150px] w-[220px] shrink-0 overflow-hidden md:h-[190px] md:w-[280px]"
                >
                  <Image src={src} alt={i < host.marquee.length ? "Inside Wonder" : ""} fill sizes="280px" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section data-header-text="ink" className="bg-cream-2 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <h2 className={sectionHeading}>{host.steps.heading}</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
                {host.steps.items.map((step, i) => (
                  <li key={step} className="flex flex-col border border-ink/10 bg-[#f8f6ee] p-7 md:p-8">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">Step</span>
                    <span className="mt-2 text-[36px] font-normal leading-none text-olive">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-6 text-base leading-relaxed text-ink">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Past events */}
        <section data-header-text="ink" style={paperTexture("#f2f0e4")} className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <Eyebrow>{host.gallery.eyebrow}</Eyebrow>
              <h2 className={`mt-4 ${sectionHeading}`}>{host.gallery.heading}</h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
              {host.gallery.images.map((src, i) => (
                <li key={src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
                  <Image src={src} alt={`Event at Wonder, photo ${i + 1}`} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ + enquiry form */}
        <section data-header-text="ink" className="bg-cream-2 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
            <div>
              <h2 className={sectionHeading}>{host.faq.heading}</h2>
              <div className="mt-8 border-t border-ink/10">
                {host.faq.items.map((item) => (
                  <details key={item.q} className="group border-b border-ink/10">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span aria-hidden="true" className="text-xl font-light leading-none text-muted transition-transform duration-200 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div id="enquire" className="scroll-mt-28">
              <h2 className={sectionHeading}>{host.form.heading}</h2>
              <div className="mt-8">
                <EnquiryForm />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">{host.form.closing}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
