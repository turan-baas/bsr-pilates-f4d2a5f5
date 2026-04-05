"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Reformer Pilates",
    description:
      "Özel tasarlanmış reformer aletlerimizle derinlemesine kas çalışması yapın. Birebir veya küçük grup derslerimizle duruşunuzu düzeltin, esnekliğinizi artırın ve çekirdek kaslarınızı güçlendirin.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    title: "Mat Pilates",
    description:
      "Klasik mat pilates ile vücut ağırlığınızı kullanarak tüm kas gruplarınızı çalıştırın. Her seviyeye uygun programlarımızla başlangıçtan ileri seviyeye kadar güvenle ilerleyin.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
  {
    title: "Kişiye Özel Program",
    description:
      "Uzman fizyoterapist ve pilates eğitmenlerimiz tarafından hazırlanan, tamamen size özel egzersiz programları. Bel, boyun ağrıları ve postür bozuklukları için rehabilitasyon odaklı çalışmalar.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useScrollReveal();

  return (
    <section id="hizmetler" className="bg-[var(--color-surface)] py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Hizmetler
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-text)] md:text-[2.75rem]">
            Size özel çözümler
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[1.125rem] leading-[1.8] text-neutral-600">
            Her bireyin ihtiyacına göre tasarlanmış profesyonel pilates programları
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group rounded-2xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-accent)]/30 hover:shadow-xl lg:p-10`}
            >
              <div className="mb-6 inline-flex rounded-xl bg-[var(--color-surface)] p-3 text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-accent)]/10">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                {service.title}
              </h3>
              <p className="mt-3 leading-[1.8] text-neutral-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#iletisim"
            className="rounded-full bg-[var(--color-accent)] px-10 py-4 text-sm font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Randevu Alın
          </a>
        </div>
      </div>
    </section>
  );
}
