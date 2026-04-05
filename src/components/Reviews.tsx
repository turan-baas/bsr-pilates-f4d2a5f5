"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    name: "Ayşe Karagöz",
    text: "BSR Pilates ile tanışmam hayatımdaki en güzel değişikliklerden biri oldu. Bel ağrılarım büyük ölçüde azaldı ve kendimi çok daha enerjik hissediyorum. Eğitmenler hem profesyonel hem de çok ilgili.",
  },
  {
    name: "Mehmet Yılmaz",
    text: "İş hayatının yoğunluğundan sonra BSR Pilates tam bir terapi gibi. Stüdyo ortamı çok huzurlu ve temiz. Reformer derslerindeki bireysel ilgi gerçekten fark yaratıyor.",
  },
  {
    name: "Elif Demir",
    text: "Hamilelik sonrası toparlanmam için başladığım pilates artık vazgeçilmezim oldu. Kişiye özel programım sayesinde güvenle ilerliyorum. Herkese gönül rahatlığıyla tavsiye ederim.",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-[var(--color-accent)]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="yorumlar" className="bg-[var(--color-surface)] py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Yorumlar
          </p>
          <div className="flex items-center justify-center gap-4">
            <span className="font-[family-name:var(--font-heading)] text-[6rem] font-bold leading-none text-[var(--color-primary)]">
              5
            </span>
            <div className="text-left">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-6 w-6 text-[var(--color-accent)]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                Google üzerinden değerlendirildi
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} relative rounded-2xl bg-white p-8 shadow-sm`}
            >
              {/* Quote mark */}
              <svg
                className="absolute right-6 top-6 h-12 w-12 text-[var(--color-accent)] opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983z" />
              </svg>
              <p className="relative z-10 italic leading-[1.8] text-neutral-600">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface)] font-medium text-[var(--color-primary)]">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-[var(--color-text)]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Google Yorumu
                  </p>
                </div>
                <div className="ml-auto">
                  <Stars />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
