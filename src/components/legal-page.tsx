import { MarketingV54Shell } from '@/components/marketing-v54/shell';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function legalMetadata(title: string, description: string) {
  return { title, description, robots: { index: true, follow: true } };
}

export function LegalPage({ title, intro, sections, notice }: { title: string; intro: string; sections: LegalSection[]; notice?: string }) {
  return (
    <MarketingV54Shell>
      <header className="max-w-4xl border-b border-[#DDE2E8] pb-8">
        <p className="rc54-eyebrow">Informations légales</p>
        <h1 className="mt-3 text-[clamp(34px,4vw,48px)] font-semibold tracking-[-0.035em] text-[#15171A]">{title}</h1>
        <p className="rc54-lede mt-4 max-w-3xl">{intro}</p>
      </header>
      {notice && <div className="mt-7 rounded-[10px] border border-[#DDE2E8] bg-[#F7F8FA] p-3.5 text-sm text-[#15171A]">{notice}</div>}
      <div className="mt-10 max-w-4xl space-y-10">
        {sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`section-${index}`}>
            <h2 id={`section-${index}`} className="text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.025em] text-[#15171A]">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph} className="rc54-note mt-3 leading-relaxed text-[#343840]">{paragraph}</p>)}
            {section.bullets && (
              <ul className="rc54-note mt-3 list-disc space-y-2 pl-6 leading-relaxed marker:text-[#3558C8] text-[#343840]">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
      <p className="rc54-note mt-12 max-w-4xl border-t border-[#DDE2E8] pt-6 text-xs">Document indicatif. Les mentions entre crochets, lorsqu’elles existent, doivent être complétées, et le texte validé par un professionnel du droit avant mise en ligne.</p>
    </MarketingV54Shell>
  );
}
