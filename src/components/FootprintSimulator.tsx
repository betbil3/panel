import {useState} from 'react';
import {
  CheckCircle2,
  Eye,
  Footprints,
  RotateCcw,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import conceptImage from '../assets/images/concept_active_passive_1796797788022.jpg';
import {SIMULATOR_ACTIONS, SimulatorAction} from '../data/lessonData';

interface FootprintSimulatorProps {
  onStartQuiz: () => void;
}

export function FootprintSimulator({onStartQuiz}: FootprintSimulatorProps) {
  const [activeIds, setActiveIds] = useState<string[]>(() =>
    SIMULATOR_ACTIONS.filter((a) => a.defaultEnabled).map((a) => a.id),
  );
  const [selectedAction, setSelectedAction] = useState<SimulatorAction>(
    SIMULATOR_ACTIONS[0],
  );

  const toggleAction = (action: SimulatorAction) => {
    setSelectedAction(action);
    setActiveIds((prev) =>
      prev.includes(action.id)
        ? prev.filter((id) => id !== action.id)
        : [...prev, action.id],
    );
  };

  const resetDefaults = () => {
    setActiveIds(
      SIMULATOR_ACTIONS.filter((a) => a.defaultEnabled).map((a) => a.id),
    );
    setSelectedAction(SIMULATOR_ACTIONS[0]);
  };

  const enabledActions = SIMULATOR_ACTIONS.filter((a) =>
    activeIds.includes(a.id),
  );
  const activeCount = enabledActions.filter(
    (a) => a.category === 'aktif',
  ).length;
  const passiveCount = enabledActions.filter(
    (a) => a.category === 'pasif',
  ).length;
  const safeCount = enabledActions.filter(
    (a) => a.category === 'guvenli',
  ).length;

  const rawExposure = activeCount * 22 + passiveCount * 24 - safeCount * 18;
  const exposureScore = Math.max(8, Math.min(100, rawExposure));

  const exposureLabel =
    exposureScore >= 65
      ? 'Yüksek Görünürlük'
      : exposureScore >= 35
        ? 'Orta Düzey İz'
        : 'Kontrollü ve Güvenli İz';

  const exposureBarColor =
    exposureScore >= 65
      ? 'bg-amber-500'
      : exposureScore >= 35
        ? 'bg-sky-600'
        : 'bg-emerald-600';

  const getCategoryMeta = (category: SimulatorAction['category']) => {
    if (category === 'aktif') {
      return {
        textClass: 'text-sky-700',
        borderClass: 'border-sky-200',
        bgClass: 'bg-sky-50/70',
        icon: Footprints,
      };
    }
    if (category === 'pasif') {
      return {
        textClass: 'text-amber-700',
        borderClass: 'border-amber-200',
        bgClass: 'bg-amber-50/70',
        icon: Radio,
      };
    }
    return {
      textClass: 'text-emerald-700',
      borderClass: 'border-emerald-200',
      bgClass: 'bg-emerald-50/70',
      icon: ShieldCheck,
    };
  };

  const selectedMeta = getCategoryMeta(selectedAction.category);
  const SelectedIcon = selectedMeta.icon;

  return (
    <section
      id="kavram-laboratuvari"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-sky-700">
            Bölüm 1 · Etkileşimli Kavram Laboratuvarı
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Bir Öğrencinin Günlük Dijital Ayak İzini İncele
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Aşağıdaki günlük internet davranışlarını açıp kapatarak hangilerinin{' '}
            <strong className="font-semibold text-slate-900">aktif</strong>,
            hangilerinin{' '}
            <strong className="font-semibold text-slate-900">pasif</strong> iz
            bıraktığını canlı olarak gözlemle.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDefaults}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Varsayılana Dön
        </button>
      </div>

      {/* Two-Zone Educational Sandbox Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Zone (60%): Interactive Action Timeline */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Günlük Davranış Listesi
              </h3>
              <p className="text-sm text-slate-500">
                İncelemek veya değiştirmek istediğin davranışa tıkla
              </p>
            </div>
            <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums whitespace-nowrap shrink-0">
              {enabledActions.length} / {SIMULATOR_ACTIONS.length} Açık
            </span>
          </div>

          <div className="space-y-3">
            {SIMULATOR_ACTIONS.map((action) => {
              const isEnabled = activeIds.includes(action.id);
              const isSelected = selectedAction.id === action.id;
              const meta = getCategoryMeta(action.category);
              const Icon = meta.icon;

              return (
                <div
                  key={action.id}
                  className={`flex flex-col gap-3 rounded-lg border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedAction(action)}
                    className="flex flex-1 items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
                  >
                    <span className="mt-0.5 font-mono text-xs font-medium text-slate-500 tabular-nums shrink-0">
                      {action.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-semibold text-slate-900">
                          {action.title}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {action.description}
                      </p>
                      <div
                        className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${meta.textClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{action.categoryLabel}</span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center justify-end gap-3 shrink-0">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isEnabled}
                      aria-label={`${action.title} durumunu değiştir`}
                      onClick={() => toggleAction(action)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        isEnabled
                          ? 'border-sky-600 bg-sky-600 text-white hover:bg-sky-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isEnabled ? (
                        <>
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Yapıldı</span>
                        </>
                      ) : (
                        <span>Yapılmadı</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Zone (40%): Live Footprint Analyzer & Concept Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live Telemetry Summary Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Anlık Dijital İz Analizi
              </h3>
              <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                %{exposureScore}
              </span>
            </div>

            <div className="mt-3">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${exposureBarColor}`}
                  style={{width: `${exposureScore}%`}}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                <span className="font-medium text-slate-800">
                  Durum: {exposureLabel}
                </span>
                <span>Kişisel veri görünürlüğü</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center">
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="font-mono text-xl font-bold text-sky-700 tabular-nums">
                  {activeCount}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">
                  Aktif İz
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="font-mono text-xl font-bold text-amber-700 tabular-nums">
                  {passiveCount}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">
                  Pasif İz
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {safeCount}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">
                  Güvenli Adım
                </div>
              </div>
            </div>
          </div>

          {/* Selected Action Deep-Dive */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span>Seçili Davranış İncelemesi</span>
            </div>

            <h4 className="mt-2 text-lg font-semibold text-slate-900">
              {selectedAction.title}
            </h4>

            <div
              className={`mt-3 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${selectedMeta.borderClass} ${selectedMeta.bgClass} ${selectedMeta.textClass}`}
            >
              <SelectedIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{selectedAction.categoryLabel}</span>
            </div>

            <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
              <div>
                <dt className="font-medium text-slate-500">
                  Kaydedilen Veri:
                </dt>
                <dd className="mt-0.5 text-slate-900">
                  {selectedAction.dataShared}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Kimler Görebilir?</dt>
                <dd className="mt-0.5 flex items-start gap-1.5 text-slate-900">
                  <Eye
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>{selectedAction.visibility}</span>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Ders Notu:</dt>
                <dd className="mt-0.5 leading-relaxed text-slate-700">
                  {selectedAction.lessonNote}
                </dd>
              </div>
            </dl>
          </div>

          {/* Concept Visual Card */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src={conceptImage}
                alt="Aktif dijital ayak izi (kamera ve mesaj paylaşımı) ile pasif dijital ayak izi (tarayıcı ve konum takibi) karşılaştırma görseli"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-sky-700">
                    Aktif Ayak İzi
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Fotoğraf yüklemek, yorum yazmak veya form doldurmak gibi
                    bilerek bıraktığımız izlerdir.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-700">
                    Pasif Ayak İzi
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Arama geçmişi, IP adresi, konum ve çerezler gibi arka
                    planda otomatik toplanan izlerdir.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onStartQuiz}
                className="mt-5 w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                Öğrendiklerini Soru-Cevapla Test Et
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
