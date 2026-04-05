"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background geometric art */}
      <div className="absolute inset-0">
        {/* Gradient mesh base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2D2D2D] to-[#3a3a3a]" />

        {/* Large accent circle */}
        <div
          className="animate-float-slow absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
          }}
        />

        {/* Floating geometric shapes */}
        <div className="animate-float absolute left-[10%] top-[20%] h-64 w-64 rounded-full border border-white/[0.04]" />
        <div className="animate-float-slow absolute bottom-[15%] right-[15%] h-48 w-48 rotate-45 border border-[var(--color-accent)]/10" />
        <div className="animate-float absolute left-[60%] top-[10%] h-32 w-32 rounded-full border border-white/[0.06]" />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Diagonal accent line */}
        <div className="absolute left-0 top-0 h-full w-full overflow-hidden">
          <div
            className="absolute -left-1/4 top-1/2 h-[1px] w-[150%] -rotate-12 opacity-[0.08]"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />
          <div
            className="absolute -left-1/4 top-[60%] h-[1px] w-[150%] -rotate-12 opacity-[0.05]"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />
        </div>

        {/* Accent glow */}
        <div
          className="animate-gradient absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 translate-y-1/3 opacity-[0.06]"
          style={{
            background:
              "radial-gradient(ellipse, var(--color-accent) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-8">
        <p className="mb-6 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
          Mecidiyeköy, İstanbul
        </p>
        <h1 className="font-[family-name:var(--font-heading)] text-[2.75rem] font-bold leading-[1.05] tracking-[-0.04em] text-white md:text-[4rem] lg:text-[5rem]">
          BSR Pilates
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg font-light leading-relaxed text-white/60 md:text-xl">
          Bedeninizi dönüştürün, kendinizi yeniden keşfedin.
          <br className="hidden sm:block" />
          Profesyonel eğitmenler eşliğinde kişiye özel pilates deneyimi.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#iletisim"
            className="rounded-full bg-[var(--color-accent)] px-10 py-4 text-sm font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Ücretsiz Deneme Dersi
          </a>
          <a
            href="#hakkimizda"
            className="rounded-full border border-white/20 px-10 py-4 text-sm font-medium uppercase tracking-[0.15em] text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white"
          >
            Daha Fazla
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
