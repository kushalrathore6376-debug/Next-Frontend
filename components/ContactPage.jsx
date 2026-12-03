import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';

const OFFICES = ['Jaipur', 'Noida', 'Faridabad', 'Kolkata', 'Gurgaon'];

const STEPS = [
  { n: '01', title: 'Review', body: 'We read the facility, the enquiry, and who should take it.' },
  { n: '02', title: 'Reply', body: 'A specialist comes back within 1–2 business days.' },
  { n: '03', title: 'Next step', body: 'An assessment, a pilot, or a briefing — agreed with you.' },
];

function Mark({ children }) {
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
      style={{ background: 'rgba(228,99,58,.1)', border: '1px solid rgba(228,99,58,.22)', color: 'var(--orange)' }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Get In Touch"
        titleMain="Let's Build a"
        titleAccent="Climate-Positive Future"
        lead="Whether you're exploring carbon capture for your facility or want to learn more about TraceXero, we'd like to hear from you."
        accent="orange"
      />

      <section className="relative py-2 sm:py-6 lg:py-8 pb-16 sm:pb-24 lg:pb-28 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="streak" style={{ left: '-15%', opacity: 0.2 }} />
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-start relative z-[2]">
          <div className="reveal-l">
            <aside className="paper-card contact-form flex flex-col gap-10 p-6 sm:p-8 lg:px-10 lg:pt-10 lg:pb-16">
              <div>
                <p className="eyebrow mb-3">Direct</p>
                <h2 className="font-display text-[32px] sm:text-[36px] leading-[1.1] text-ink mb-3">Speak with the team</h2>
                <p className="text-[14px] leading-[1.75] text-ink-soft font-light max-w-[36ch]">
                  Facility assessments, pilots, and offtake. One enquiry is enough to start the conversation.
                </p>
              </div>

              <div>
              <a href="mailto:info@tracexero.com" className="flex items-center gap-4 group">
                <Mark><path d="M2 6h20v12H2z" /><path d="M22 6l-10 7L2 6" /></Mark>
                <div>
                  <div className="text-[11px] text-muted tracking-[.14em] uppercase mb-1">Email</div>
                  <div className="text-[15px] text-ink font-light break-words group-hover:text-[var(--orange)] transition-colors duration-300">info@tracexero.com</div>
                </div>
              </a>

              <div className="mt-8">
                <div className="flex items-center gap-4 mb-4">
                  <Mark><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></Mark>
                  <div className="text-[11px] text-muted tracking-[.14em] uppercase">Offices</div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {OFFICES.map((city) => (
                    <li key={city} className="px-3.5 py-2 rounded-full text-[13px] text-ink font-light bg-white/75 border border-[var(--line)]">
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
              </div>

              <div>
                <div className="text-[11px] text-muted tracking-[.14em] uppercase mb-4">What happens next</div>
                <ol className="space-y-5">
                  {STEPS.map((step) => (
                    <li key={step.n} className="flex gap-4 items-start">
                      <span className="font-display text-[18px] text-[var(--orange)] leading-none pt-0.5">{step.n}</span>
                      <div>
                        <div className="text-[14px] text-ink">{step.title}</div>
                        <p className="text-[13px] leading-[1.6] text-ink-soft font-light mt-0.5">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 pt-5 border-t border-[var(--line)] text-[13px] leading-[1.7] text-ink-soft font-light">
                  We reply by email or on the number you share.
                </p>
              </div>
            </aside>
          </div>

          <div className="reveal-r">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
