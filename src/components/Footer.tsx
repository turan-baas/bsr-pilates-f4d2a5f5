export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
              <span className="text-[var(--color-accent)]">BSR</span> Pilates
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              İstanbul Mecidiyeköy&apos;de profesyonel pilates stüdyosu. Sağlıklı
              bir yaşam için ilk adımı bizimle atın.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.15em] text-white/40">
              Hızlı Bağlantılar
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: "#anasayfa", label: "Ana Sayfa" },
                { href: "#hakkimizda", label: "Hakkımızda" },
                { href: "#hizmetler", label: "Hizmetler" },
                { href: "#yorumlar", label: "Yorumlar" },
                { href: "#iletisim", label: "İletişim" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors hover:text-[var(--color-accent)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.15em] text-white/40">
              İletişim Bilgileri
            </p>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+905315631180"
                className="block transition-colors hover:text-[var(--color-accent)]"
              >
                +90 531 563 11 80
              </a>
              <p>
                Arıkan İş Merkezi, Mecidiyeköy Mah.
                <br />
                Eski Osmanlı Sk. No:30, 34381
                <br />
                Şişli / İstanbul
              </p>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/30">
          © 2026 BSR Pilates. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
