import {ArrowDown, BookOpenCheck} from 'lucide-react';
import heroImage from './assets/images/hero_digital_footprint_1796797788016.jpg';
import {FootprintSimulator} from './components/FootprintSimulator';
import {GoldenRulesSection} from './components/GoldenRulesSection';
import {QuizWorkshop} from './components/QuizWorkshop';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#giris"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('giris');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            Dijital Ayak İzi
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Ana menü"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#giris"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('giris');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Giriş
            </a>
            <a
              href="#kavram-laboratuvari"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('kavram-laboratuvari');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kavram Laboratuvarı
            </a>
            <a
              href="#soru-cevap"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('soru-cevap');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Soru-Cevap
            </a>
            <a
              href="#ders-ozeti"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('ders-ozeti');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ders Özeti
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('soru-cevap')}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Sorulara Geç
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="giris"
          className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-sky-700">
                5. Sınıf Bilişim Teknolojileri · Etkileşimli Ders Materyali
              </p>
              <h1
                className="mt-2 font-bold tracking-tight text-slate-900 leading-[1.12] text-balance"
                style={{fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)'}}
              >
                İnternette Bıraktığın İzleri Keşfet ve Yönet
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Kumsalda yürürken nasıl ayak izi bırakıyorsak, internette
                dolaşırken, arama yaparken ve fotoğraf paylaşırken de{' '}
                <strong className="font-semibold text-slate-900">
                  dijital ayak izi
                </strong>{' '}
                bırakırız. Bu derste günlük senaryoları inceleyip soru-cevap
                atölyesinde bilgini test edeceksin.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('soru-cevap')}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Soru-Cevaba Başla</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('kavram-laboratuvari')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span>Kavram Laboratuvarını Aç</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  src={heroImage}
                  alt="Dijital dünyada ayak izlerinin veri ağlarına ve koruyucu güvenlik kalkanlarına dönüşümünü gösteren eğitim görseli"
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Curriculum Overview Strip */}
          <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
            <div className="p-4 sm:p-5">
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                16
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Etkileşimli Soru-Cevap
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                3 Tür
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Çoktan Seçmeli, D/Y, Sınıflama
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                7 Adım
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Günlük Dijital İz Simülatörü
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                5. Sınıf
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Bilişim Teknolojileri Kazanımı
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Footprint Simulator */}
        <FootprintSimulator
          onStartQuiz={() => scrollToSection('soru-cevap')}
        />

        {/* Section 2: Interactive Q&A Workshop */}
        <QuizWorkshop />

        {/* Section 3: Lesson Summary / 5 Golden Rules */}
        <GoldenRulesSection />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span>
            5. Sınıf Bilişim Teknolojileri · Dijital Ayak İzi Etkileşimli Ders
            Uygulaması
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('giris')}
            className="font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4"
          >
            Yukarı Dön
          </button>
        </div>
      </footer>
    </div>
  );
}
