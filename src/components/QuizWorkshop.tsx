import {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  HelpCircle,
  Maximize2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  QuizQuestion,
  TOPIC_LABELS,
  TopicKey,
} from '../data/lessonData';

type FilterTopic = 'all' | TopicKey;

const STORAGE_KEY = 'dijital_ayak_izi_quiz_v1';

interface SavedQuizState {
  answers: Record<string, number>;
  filterTopic: FilterTopic;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizWorkshop() {
  const [filterTopic, setFilterTopic] = useState<FilterTopic>('all');
  const [questionOrder, setQuestionOrder] = useState<string[]>(() =>
    QUIZ_QUESTIONS.map((q) => q.id),
  );
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedQuizState> | null;
        if (
          parsed &&
          typeof parsed === 'object' &&
          parsed.answers &&
          typeof parsed.answers === 'object' &&
          !Array.isArray(parsed.answers)
        ) {
          return parsed.answers;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [smartboardMode, setSmartboardMode] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    try {
      const payload: SavedQuizState = {answers, filterTopic};
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [answers, filterTopic]);

  const orderedQuestions = useMemo(() => {
    const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
    return questionOrder
      .map((id) => byId.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
  }, [questionOrder]);

  const activeQuestions = useMemo(() => {
    let list =
      filterTopic === 'all'
        ? orderedQuestions
        : orderedQuestions.filter((q) => q.topic === filterTopic);

    if (reviewWrongOnly) {
      const wrongList = list.filter(
        (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex,
      );
      if (wrongList.length > 0) {
        list = wrongList;
      }
    }
    return list;
  }, [orderedQuestions, filterTopic, reviewWrongOnly, answers]);

  const safeIndex = Math.min(
    currentIndex,
    Math.max(0, activeQuestions.length - 1),
  );
  const currentQuestion = activeQuestions[safeIndex];

  const selectedOption = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    currentQuestion !== undefined &&
    selectedOption === currentQuestion.correctIndex;

  useEffect(() => {
    setShowHint(false);
    setSecondsLeft(30);
  }, [safeIndex, filterTopic, reviewWrongOnly]);

  useEffect(() => {
    if (!timerEnabled || isAnswered || showResults) return;
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerEnabled, isAnswered, showResults, secondsLeft]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || isAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (safeIndex < activeQuestions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  const handleFilterChange = (topic: FilterTopic) => {
    setFilterTopic(topic);
    setReviewWrongOnly(false);
    setShowResults(false);
    setCurrentIndex(0);
  };

  const handleShuffle = () => {
    const copy = [...questionOrder];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setQuestionOrder(copy);
    setCurrentIndex(0);
    setShowResults(false);
  };

  const handleResetAll = () => {
    setAnswers({});
    setReviewWrongOnly(false);
    setShowResults(false);
    setCurrentIndex(0);
    setSecondsLeft(30);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleRetryWrong = () => {
    const wrongIds = activeQuestions
      .filter(
        (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex,
      )
      .map((q) => q.id);

    if (wrongIds.length === 0) return;

    setAnswers((prev) => {
      const next = {...prev};
      for (const id of wrongIds) {
        delete next[id];
      }
      return next;
    });
    setReviewWrongOnly(false);
    setShowResults(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showResults || !currentQuestion) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (!isAnswered) {
        if (key === '1' || key === 'a') handleSelectOption(0);
        if (key === '2' || key === 'b') handleSelectOption(1);
        if ((key === '3' || key === 'c') && currentQuestion.options.length > 2)
          handleSelectOption(2);
        if ((key === '4' || key === 'd') && currentQuestion.options.length > 3)
          handleSelectOption(3);
      } else if (key === 'enter' || key === 'arrowright') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Compute overall statistics for current filter
  const scopedQuestions =
    filterTopic === 'all'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.topic === filterTopic);
  const answeredCount = scopedQuestions.filter(
    (q) => answers[q.id] !== undefined,
  ).length;
  const correctCount = scopedQuestions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;
  const wrongCount = answeredCount - correctCount;
  const accuracyPct =
    scopedQuestions.length > 0
      ? Math.round((correctCount / scopedQuestions.length) * 100)
      : 0;

  const topicBreakdown = (['temel', 'aktif_pasif', 'guvenlik'] as TopicKey[]).map(
    (topic) => {
      const qs = QUIZ_QUESTIONS.filter((q) => q.topic === topic);
      const ok = qs.filter((q) => answers[q.id] === q.correctIndex).length;
      const done = qs.filter((q) => answers[q.id] !== undefined).length;
      return {
        topic,
        label: TOPIC_LABELS[topic],
        total: qs.length,
        correct: ok,
        answered: done,
        percent: qs.length > 0 ? Math.round((ok / qs.length) * 100) : 0,
      };
    },
  );

  return (
    <section
      id="soru-cevap"
      className="border-t border-slate-200 bg-white/70 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">
              Bölüm 2 · Etkileşimli Soru-Cevap Atölyesi
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Sınıf Tartışması ve Pekiştirme Soruları
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Çoktan seçmeli, doğru-yanlış ve sınıflandırma sorularıyla bilgini
              ölç. İpucu alabilir, akıllı tahta görünümüne geçebilirsin.
            </p>
          </div>

          {/* Live Scoreboard Summary (Clean Unboxed Typography) */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span>
              Çözülen:{' '}
              <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                {answeredCount}/{scopedQuestions.length}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              Doğru:{' '}
              <strong className="font-mono font-semibold text-emerald-700 tabular-nums">
                {correctCount}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              Yanlış:{' '}
              <strong className="font-mono font-semibold text-rose-700 tabular-nums">
                {wrongCount}
              </strong>
            </span>
          </div>
        </div>

        {/* Workspace Toolbar: Topic Filter + Classroom Controls */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Segmented Topic Filter */}
          <div
            role="tablist"
            aria-label="Konu filtresi"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
          >
            {(['all', 'temel', 'aktif_pasif', 'guvenlik'] as FilterTopic[]).map(
              (topic) => {
                const isActive = filterTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(topic)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {TOPIC_LABELS[topic]}
                  </button>
                );
              },
            )}
          </div>

          {/* Classroom Tools */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSmartboardMode((v) => !v)}
              aria-pressed={smartboardMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                smartboardMode
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Büyük Görünüm</span>
            </button>

            <button
              type="button"
              onClick={() => setTimerEnabled((v) => !v)}
              aria-pressed={timerEnabled}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                timerEnabled
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Süre Sayacı</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Soruları Karıştır</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResults((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showResults ? 'Sorulara Dön' : 'Başarı Raporu'}</span>
            </button>
          </div>
        </div>

        {/* Main Stage: Either Question View or Results Scorecard */}
        {showResults ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-sky-700">
                  Değerlendirme Karnesi
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  {accuracyPct >= 80
                    ? 'Harika! Bilinçli Bir Dijital Vatandaşsın'
                    : accuracyPct >= 50
                      ? 'Güzel İlerleme! Birkaç Konuyu Tekrar Edebilirsin'
                      : 'Başlangıç İçin İyi, Kavram Laboratuvarına Göz Atabilirsin'}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Seçili kapsamdaki {scopedQuestions.length} sorudan{' '}
                  {answeredCount} tanesini yanıtladın.
                </p>
              </div>

              <div className="flex items-baseline gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 shrink-0">
                <span className="font-mono text-4xl font-bold text-slate-900 tabular-nums">
                  %{accuracyPct}
                </span>
                <span className="text-sm font-medium text-slate-600">
                  Başarı
                </span>
              </div>
            </div>

            {/* Topic Breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {topicBreakdown.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-lg border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {item.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-sky-700 tabular-nums">
                      {item.correct}/{item.total}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all duration-300"
                      style={{width: `${item.percent}%`}}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600 tabular-nums">
                    Yanıtlanan: {item.answered}/{item.total} · Başarı: %
                    {item.percent}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowResults(false)}
                  className="rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  Sorulara Geri Dön
                </button>
                {wrongCount > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryWrong}
                    className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  >
                    Yanlışları Tekrar Çöz ({wrongCount})
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Tüm Yanıtları Sıfırla
              </button>
            </div>
          </div>
        ) : currentQuestion ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Main Question Card */}
            <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {/* Unboxed Metadata Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    Soru {safeIndex + 1} / {activeQuestions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.typeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-700">
                    {currentQuestion.topicLabel}
                  </span>
                </div>

                {timerEnabled && (
                  <div
                    className={`flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums ${
                      secondsLeft <= 5 && !isAnswered
                        ? 'text-rose-700'
                        : 'text-slate-700'
                    }`}
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{secondsLeft} sn</span>
                  </div>
                )}
              </div>

              {/* Scenario Vignette if present (No thick border-l-4!) */}
              {currentQuestion.scenarioContext && (
                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Sınıf Senaryosu
                  </p>
                  <p
                    className={`mt-1 text-slate-800 leading-relaxed ${
                      smartboardMode ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                    }`}
                  >
                    {currentQuestion.scenarioContext}
                  </p>
                </div>
              )}

              {/* Question Prompt */}
              <h3
                className={`mt-5 font-bold tracking-tight text-slate-900 leading-snug text-balance ${
                  smartboardMode
                    ? 'text-2xl sm:text-3xl'
                    : 'text-xl sm:text-2xl'
                }`}
              >
                {currentQuestion.prompt}
              </h3>

              {/* Answer Options */}
              <div
                className={`mt-6 grid gap-3 ${
                  currentQuestion.options.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {currentQuestion.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
                  let letterStyle =
                    'border-slate-200 bg-slate-50 text-slate-700';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      buttonStyle =
                        'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                      letterStyle =
                        'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isThisSelected) {
                      buttonStyle =
                        'border-rose-400 bg-rose-50/70 text-rose-950';
                      letterStyle = 'border-rose-600 bg-rose-600 text-white';
                    } else {
                      buttonStyle =
                        'border-slate-200 bg-slate-50/60 text-slate-500';
                      letterStyle =
                        'border-slate-200 bg-slate-100 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`group flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-default ${buttonStyle}`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-semibold transition-colors ${letterStyle}`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span
                        className={`flex-1 font-medium leading-snug ${
                          smartboardMode ? 'text-lg sm:text-xl' : 'text-base'
                        }`}
                      >
                        {option}
                      </span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle
                          className="h-5 w-5 shrink-0 text-rose-600"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hint Control (Before Answering) */}
              {!isAnswered && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {showHint ? 'İpucunu Gizle' : 'Öğrenci İpucu Göster'}
                    </span>
                  </button>
                  {showHint && (
                    <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-4 text-sm text-sky-950">
                      <span className="font-semibold">İpucu: </span>
                      {currentQuestion.hint}
                    </div>
                  )}
                </div>
              )}

              {/* Answer Feedback & Explanation */}
              {isAnswered && (
                <div
                  role="status"
                  className={`mt-6 rounded-xl border p-5 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                      : 'border-rose-200 bg-rose-50/60 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-5 w-5 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>Doğru Cevap! Tebrikler.</span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-5 w-5 text-rose-700"
                          aria-hidden="true"
                        />
                        <span>
                          Yanlış Cevap — Doğru seçenek:{' '}
                          {OPTION_LETTERS[currentQuestion.correctIndex]}
                        </span>
                      </>
                    )}
                  </div>
                  <p
                    className={`mt-2 leading-relaxed ${
                      smartboardMode ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                    }`}
                  >
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Question Navigation Footer */}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Önceki</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span>
                    {safeIndex < activeQuestions.length - 1
                      ? 'Sonraki Soru'
                      : 'Sonucu Gör'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Sidebar: Question Map & Quick Teacher Controls */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Soru Haritası
                  </h4>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {answeredCount}/{scopedQuestions.length} tamamlandı
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-4">
                  {activeQuestions.map((q, idx) => {
                    const ans = answers[q.id];
                    const isCurrent = idx === safeIndex;
                    const qAnswered = ans !== undefined;
                    const qCorrect = qAnswered && ans === q.correctIndex;

                    let cellClass =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300';
                    if (qAnswered) {
                      cellClass = qCorrect
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-rose-300 bg-rose-50 text-rose-800';
                    }
                    if (isCurrent) {
                      cellClass += ' ring-2 ring-sky-600 ring-offset-1';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Soru ${idx + 1}`}
                        className={`flex h-10 items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${cellClass}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>Yeşil: Doğru</span>
                  <span>Kırmızı: Yanlış</span>
                  <span>Gri: Bekliyor</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="text-sm font-semibold text-slate-900">
                  Sınıf Kullanım İpuçları
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                  <li>
                    • Akıllı tahtada soruların uzaktan rahat okunması için{' '}
                    <strong className="text-slate-800">Büyük Görünüm</strong>{' '}
                    düğmesini açabilirsiniz.
                  </li>
                  <li>
                    • Cevabı açıklamadan önce sınıfça fikir yürütmek için{' '}
                    <strong className="text-slate-800">
                      Öğrenci İpucu Göster
                    </strong>{' '}
                    seçeneğini kullanabilirsiniz.
                  </li>
                  <li>
                    • Klavyeden <span className="font-mono">A, B, C, D</span>{' '}
                    veya <span className="font-mono">1-4</span> tuşlarıyla hızlı
                    yanıt verebilirsiniz.
                  </li>
                </ul>

                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Yeni Sınıf İçin Yanıtları Sıfırla
                  </button>
                )}
              </div>
            </aside>
          </div>
        ) : null}
      </div>
    </section>
  );
}
