import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import SEOHead from '../components/ui/SEOHead.tsx';
import PageContainer from '../components/layout/PageContainer.tsx';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { RTO_QUESTIONS, type RtoSignKind } from '../data/rto-questions.ts';

function RoadSignVisual({ kind }: { kind: RtoSignKind }) {
  switch (kind) {
    case 'stop':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20" aria-label="STOP octagonal road sign">
          <polygon
            points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <text x="50" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">
            STOP
          </text>
        </svg>
      );
    case 'no_entry':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20" aria-label="No Entry circular road sign">
          <circle cx="50" cy="50" r="44" fill="#DC2626" stroke="#0A0A0A" strokeWidth="2" />
          <rect x="18" y="42" width="64" height="16" rx="2" fill="#FFFFFF" />
        </svg>
      );
    case 'school_ahead':
      return (
        <svg viewBox="0 0 100 90" className="h-20 w-20" aria-label="School Ahead warning triangle">
          <polygon points="50,8 92,82 8,82" fill="#FFFFFF" stroke="#DC2626" strokeWidth="8" strokeLinejoin="round" />
          <circle cx="42" cy="46" r="5" fill="#0A0A0A" />
          <path d="M42 52v14M34 58l8-4 8 4M42 66l-6 10M42 66l6 10" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="62" cy="50" r="4" fill="#0A0A0A" />
          <path d="M62 55v12M56 60l6-3 6 3M62 67l-4 9M62 67l4 9" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'no_overtaking':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20" aria-label="Overtaking Prohibited sign">
          <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#DC2626" strokeWidth="10" />
          <rect x="24" y="42" width="20" height="18" rx="4" fill="#DC2626" />
          <rect x="56" y="42" width="20" height="18" rx="4" fill="#0A0A0A" />
          <line x1="20" y1="20" x2="80" y2="80" stroke="#DC2626" strokeWidth="7" />
        </svg>
      );
    case 'pedestrian_crossing':
      return (
        <svg viewBox="0 0 100 90" className="h-20 w-20" aria-label="Pedestrian Crossing ahead sign">
          <polygon points="50,8 92,82 8,82" fill="#FFFFFF" stroke="#DC2626" strokeWidth="8" strokeLinejoin="round" />
          <circle cx="50" cy="36" r="5" fill="#0A0A0A" />
          <path d="M50 42v14M40 48l10-4 10 4M50 56l-8 12M50 56l9 12" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="28" y1="74" x2="72" y2="74" stroke="#0A0A0A" strokeWidth="3" strokeDasharray="6 4" />
        </svg>
      );
    case 'compulsory_left':
    default:
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20" aria-label="Compulsory Turn Left sign">
          <circle cx="50" cy="50" r="44" fill="#1D4ED8" />
          <path d="M62 72V44a8 8 0 00-8-8H32M40 26L28 36l12 10" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function RtoPracticePage() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  const current = RTO_QUESTIONS[index];
  const selectedChoice = answers[current.id];
  const answeredCount = Object.keys(answers).length;
  const correctCount = RTO_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
  const passThreshold = 9;

  const chooseOption = (optIdx: number) => {
    if (answers[current.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
  };

  const resetTest = () => {
    setAnswers({});
    setIndex(0);
    setFinished(false);
  };

  return (
    <PageContainer>
      <SEOHead
        title="Free RTO Learner's Licence Mock Test (15 Questions) | DriveShala"
        description="Practice official Indian RTO Learner's Licence questions covering mandatory road signs, traffic rules, and Motor Vehicles Act provisions."
        canonical="https://driveshala.com/rto-practice"
      />
      <Header />

      <main className="min-h-[80vh] bg-[#FAFAFA] py-8 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                RTO Exam Preparation
              </p>
              <h1 className="mt-1 text-[24px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[30px]">
                Learner&apos;s Licence Mock Test
              </h1>
            </div>

            <div className="rounded-lg border border-[#E4E6EB] bg-white px-3.5 py-2 font-mono text-[12.5px] font-semibold text-[#0A0A0A] tabular-nums">
              Score: {correctCount} / {answeredCount}
            </div>
          </div>

          {finished ? (
            <div className="rounded-xl border border-[#0A0A0A] bg-white p-6 sm:p-8">
              <span
                className={`inline-block rounded px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                  correctCount >= passThreshold
                    ? 'bg-[#0A0A0A] text-[#FAFAFA]'
                    : 'border border-[#0A0A0A]/25 bg-[#FAFAFA] text-[#0A0A0A]'
                }`}
              >
                {correctCount >= passThreshold ? 'Passed Practice Criteria' : 'Needs More Practice'}
              </span>

              <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-[#0A0A0A] tabular-nums">
                You scored {correctCount} out of {RTO_QUESTIONS.length}
              </h2>
              <p className="mt-2 text-[14px] text-[#4B5563]">
                RTO computer tests typically require at least {passThreshold}/{RTO_QUESTIONS.length} (60%) to pass your Learner&apos;s Licence exam.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E4E6EB] pt-5">
                <button
                  type="button"
                  onClick={resetTest}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#0A0A0A] bg-white px-5 text-[13.5px] font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retake Mock Test</span>
                </button>
                <Link
                  to="/schools"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 text-[13.5px] font-semibold text-[#FAFAFA] hover:bg-[#1C1C1C]"
                >
                  <span>Find a Driving School Near Me</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E4E6EB] bg-white p-5 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-2 border-b border-[#E4E6EB] pb-4">
                <span className="rounded border border-[#E4E6EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A]">
                  Question {index + 1} of {RTO_QUESTIONS.length}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                  {current.category}
                </span>
              </div>

              {current.sign && (
                <div className="mb-5 flex justify-center rounded-xl border border-[#E4E6EB] bg-[#FAFAFA] p-4">
                  <RoadSignVisual kind={current.sign} />
                </div>
              )}

              <h2 className="text-[17px] font-bold leading-snug text-[#0A0A0A] sm:text-[19px]">
                {current.question}
              </h2>

              <div className="mt-5 space-y-2.5">
                {current.options.map((option, optIdx) => {
                  const hasAnswered = selectedChoice !== undefined;
                  const isCorrectOpt = optIdx === current.correctIndex;
                  const isChosen = optIdx === selectedChoice;

                  let style =
                    'border border-[#0A0A0A]/15 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]';
                  if (hasAnswered) {
                    if (isCorrectOpt) {
                      style = 'border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] font-semibold';
                    } else if (isChosen) {
                      style = 'border-2 border-[#0A0A0A]/45 bg-[#FAFAFA] text-[#0A0A0A] line-through';
                    } else {
                      style = 'border border-[#0A0A0A]/10 bg-[#FAFAFA] text-[#0A0A0A]/50 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => chooseOption(optIdx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left text-[14px] transition ${style}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FAFAFA]" />
                      )}
                      {hasAnswered && isChosen && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedChoice !== undefined && (
                <div className="mt-5 rounded-xl border border-[#E4E6EB] bg-[#FAFAFA] p-4 text-[13px] leading-relaxed text-[#374151]">
                  <span className="font-bold text-[#0A0A0A]">Explanation: </span>
                  {current.explanation}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4E6EB] pt-5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => setIndex((i) => Math.max(0, i - 1))}
                  className="h-10 rounded-lg border border-[#E4E6EB] bg-white px-4 text-[13px] font-semibold text-[#0A0A0A] disabled:opacity-40"
                >
                  Previous
                </button>

                {index < RTO_QUESTIONS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setIndex((i) => i + 1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 text-[13px] font-semibold text-white hover:bg-[#1F242D]"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFinished(true)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 text-[13px] font-semibold text-[#FAFAFA] hover:bg-[#1C1C1C]"
                  >
                    <span>View Final Score</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </PageContainer>
  );
}
