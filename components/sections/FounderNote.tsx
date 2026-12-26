import { founderNote } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { paperTexture } from "@/lib/texture";

export function FounderNote() {
  const [lead, ...rest] = founderNote.paragraphs;

  return (
    <section
      id="our-story"
      data-header-text="ink"
      style={paperTexture("#f2f0e4")}
      className="py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <Eyebrow>{founderNote.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[32px] font-bold uppercase leading-[1.1] text-ink md:text-[40px]">
              {founderNote.heading}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="max-w-[62ch]">
            <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">{lead}</p>
            {rest.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-base leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <div className="mt-10 flex items-end gap-4">
              <span className="font-script text-[26px] leading-none text-olive md:text-[30px]">
                {founderNote.signature}
              </span>
              <span className="pb-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted md:text-xs">
                {founderNote.role}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
