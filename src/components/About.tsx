"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-5">
          {/* Text */}
          <div className="lg:col-span-3">
            <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Hakkımızda
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-text)] md:text-[2.75rem]">
              Bedeninize değer veren
              <br />
              bir stüdyo deneyimi
            </h2>
            <div className="mt-8 space-y-6 text-[1.125rem] leading-[1.8] text-neutral-600">
              <p>
                BSR Pilates, İstanbul&apos;un kalbinde, Mecidiyeköy&apos;nin dinamik
                enerjisini sakin ve huzurlu bir stüdyo atmosferiyle buluşturuyor.
                Şişli&apos;nin merkezinde, ulaşımı kolay konumumuzda sizi ağırlamaktan
                mutluluk duyuyoruz.
              </p>
              <p>
                Uzman eğitmenlerimiz, her bireyin farklı ihtiyaçlarına özel programlar
                tasarlayarak pilatesin dönüştürücü gücünü hayatınıza taşıyor.
                Reformer pilates, mat pilates ve grup derslerimizle bedeninizi
                güçlendirirken zihninizi de dinlendiriyoruz.
              </p>
              <p>
                Amacımız sadece egzersiz değil; sağlıklı bir yaşam biçimi
                oluşturmanıza rehberlik etmek. İlk günden itibaren kendinizi
                özel hissedeceğiniz, kişiye özel bir deneyim sizi bekliyor.
              </p>
            </div>
          </div>

          {/* Decorative element */}
          <div className="relative flex items-center justify-center lg:col-span-2">
            <div className="relative h-80 w-full max-w-xs">
              {/* Background shapes */}
              <div className="absolute right-0 top-0 h-64 w-64 rounded-3xl bg-[var(--color-surface)]" />
              <div className="absolute bottom-0 left-0 h-48 w-48 rounded-3xl border-2 border-[var(--color-accent)]/20" />

              {/* Rating card */}
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-8 shadow-xl">
                <p className="text-center font-[family-name:var(--font-heading)] text-6xl font-bold text-[var(--color-primary)]">
                  5.0
                </p>
                <div className="mt-3 flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-2 text-center text-sm text-[var(--color-text-muted)]">
                  Google Değerlendirme
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
