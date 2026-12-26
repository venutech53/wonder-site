import Image from "next/image";
import { MessageCircle, Mail } from "lucide-react";
import { contact, passes } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const formatLKR = (n: number) => `LKR ${n.toLocaleString("en-US")}`;

export function PassesSection() {
  return (
    <section id="passes" data-header-text="cream" className="bg-olive py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow tone="cream">{passes.eyebrow}</Eyebrow>
            <h2 className="text-[32px] font-bold uppercase leading-[1.1] text-cream-text md:text-[40px]">
              {passes.heading}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-cream-text/80">{passes.intro}</p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden border border-cream-text/15 bg-cream-text/15 sm:grid-cols-2 lg:grid-cols-4">
          {passes.items.map((pass) => (
            <li key={pass.name} className="flex flex-col bg-olive">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={pass.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                <div>
                  <h3 className="text-base font-bold uppercase tracking-wide text-cream-text">{pass.name}</h3>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-cream-text/60">{pass.term}</p>
                </div>
                <p className="text-sm leading-relaxed text-cream-text/80">{pass.body}</p>
                <p className="mt-auto pt-2 text-xl font-bold text-cream-text">{formatLKR(pass.price)}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-cream-text/80">{passes.disclaimer}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cream-text px-6 py-3 text-[13px] font-medium uppercase tracking-[0.05em] text-ink transition-colors hover:bg-cream"
            >
              <MessageCircle size={16} strokeWidth={1.75} />
              WhatsApp {contact.whatsappDisplay}
            </a>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Wonder passes")}`}
              className="inline-flex items-center gap-2 rounded-full border border-cream-text/60 px-6 py-3 text-[13px] font-medium uppercase tracking-[0.05em] text-cream-text transition-colors hover:border-cream-text hover:bg-cream-text/10"
            >
              <Mail size={16} strokeWidth={1.75} />
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
