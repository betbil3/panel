import {GOLDEN_RULES} from '../data/lessonData';

export function GoldenRulesSection() {
  return (
    <section
      id="ders-ozeti"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-medium text-sky-700">
          Bölüm 3 · Ders Sonu Özeti
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
          Dijital Ayak İzini Korumak İçin 5 Altın Kural
        </h2>
        <p className="mt-2 text-base text-slate-600">
          Dersi tamamlarken sınıfça hatırlamamız gereken temel davranış
          ilkeleri.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GOLDEN_RULES.map((rule) => (
          <article
            key={rule.number}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums">
                {rule.number}. Kural
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                {rule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {rule.summary}
              </p>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
              {rule.example}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
