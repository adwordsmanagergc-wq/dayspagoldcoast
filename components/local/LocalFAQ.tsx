import type { QA } from '@/lib/localContent';

export function LocalFAQ({ heading, faqs }: { heading: string; faqs: QA[] }) {
  return (
    <section id="faq" aria-labelledby="faq-h" className="mx-auto max-w-site px-5 py-20 md:px-10 md:py-24">
      <div className="grid gap-10 md:grid-cols-12">
        <h2 id="faq-h" className="text-[clamp(32px,4vw,56px)] font-light leading-[1.05] md:col-span-4">{heading}</h2>
        <div className="border-t border-hairline md:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-hairline" open={i === 0}>
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4">
                <h3 className="text-[19px] leading-snug md:text-[22px] md:font-light">{f.q}</h3>
                <span aria-hidden className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-lagoon shadow-[inset_0_0_0_1px_var(--hairline)] transition-transform duration-200 ease-out group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[64ch] pb-6 text-ink-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
