"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="iletisim" className="py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: Contact info + form */}
          <div>
            <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              İletişim
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-text)] md:text-[2.75rem]">
              Bizimle iletişime geçin
            </h2>

            <div className="mt-8 space-y-5">
              {/* Phone */}
              <a
                href="tel:+905315631180"
                className="flex items-center gap-4 text-[1.125rem] text-neutral-600 transition-colors hover:text-[var(--color-accent)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]">
                  <svg className="h-5 w-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </span>
                +90 531 563 11 80
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 text-[1.125rem] text-neutral-600">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]">
                  <svg className="h-5 w-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </span>
                <span>
                  Arıkan İş Merkezi, Mecidiyeköy Mah.
                  <br />
                  Eski Osmanlı Sk. No:30, 34381
                  <br />
                  Şişli / İstanbul
                </span>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Adınız"
                  className="rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all"
                />
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Mesajınız..."
                className="w-full rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all resize-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[var(--color-accent)] px-10 py-4 text-sm font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right: Map placeholder */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-[var(--color-primary)]">
            {/* Decorative map illustration */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
            </div>

            {/* Map pin */}
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-[var(--color-accent)]/20 animate-pulse" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
              </div>
              <p className="mt-8 font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                BSR Pilates
              </p>
              <p className="mt-2 max-w-xs text-center text-sm text-white/50">
                Mecidiyeköy Mah. Eski Osmanlı Sk. No:30, Şişli / İstanbul
              </p>
              <a
                href="https://maps.google.com/?q=Mecidiyeköy+Mahallesi+Eski+Osmanlı+Sk+No:30+34381+Şişli+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                Google Maps&apos;te Aç
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
