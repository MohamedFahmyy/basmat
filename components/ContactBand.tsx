import { CONTACT } from "@/data/products";

export function ContactBand() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-[72px] bg-[var(--paper)] py-[56px] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <div className="mx-auto max-w-[680px] text-center">
          <h2
            id="contact-heading"
            className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.15] text-[var(--ink)]"
          >
            تواصل معنا
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto my-5 h-px w-[80px] bg-[var(--gold)]"
          />

          <p className="text-[1rem] leading-[1.8] text-[var(--muted)]">
            للاستفسار عن المنتجات والأسعار وطلبات الجملة، تواصل معنا مباشرة.
          </p>

          {/* Three pill-shaped contact rows */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-[440px] items-center justify-between gap-4 rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3.5 text-[0.95rem] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              <span className="inline-flex items-center gap-2.5 text-[var(--muted)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                </svg>
                <span>واتساب</span>
              </span>
              <span dir="ltr" className="font-medium text-[var(--ink)]">
                {CONTACT.whatsappDisplay}
              </span>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="flex w-full max-w-[440px] items-center justify-between gap-4 rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3.5 text-[0.95rem] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              <span className="inline-flex items-center gap-2.5 text-[var(--muted)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span>الهاتف</span>
              </span>
              <span dir="ltr" className="font-medium text-[var(--ink)]">
                {CONTACT.phoneDisplay}
              </span>
            </a>

            <a
              href={CONTACT.emailHref}
              className="flex w-full max-w-[440px] items-center justify-between gap-4 rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3.5 text-[0.95rem] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              <span className="inline-flex items-center gap-2.5 text-[var(--muted)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>البريد الإلكتروني</span>
              </span>
              <span dir="ltr" className="font-medium text-[var(--ink)]">
                {CONTACT.email}
              </span>
            </a>
          </div>

          {/* Primary WhatsApp CTA */}
          <div className="mt-8">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[48px] items-center justify-center rounded-full bg-[var(--spice)] px-8 text-[0.95rem] font-medium text-[var(--card)] transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              راسلنا على واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
