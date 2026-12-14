import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { ESSAY_QUESTIONS, MCQ_QUESTIONS } from '../data/ch08Data';
import { soundEngine } from '../utils/sound';

export type QuizMode = 'practice' | 'exam';

interface MockExamSectionProps {
  quizMode: QuizMode;
  onChangeQuizMode: (mode: QuizMode) => void;
  mcqAnswers: Record<number, number>;
  onSelectMcqAnswer: (questionId: number, optionIndex: number) => void;
  examSubmitted: boolean;
  onSubmitExam: () => void;
  onResetExam: () => void;
  essayAnswers: Record<number, string>;
  onChangeEssayAnswer: (questionId: number, text: string) => void;
  essayScores: Record<number, number>;
  onChangeEssayScore: (questionId: number, score: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const MockExamSection: React.FC<MockExamSectionProps> = ({
  quizMode,
  onChangeQuizMode,
  mcqAnswers,
  onSelectMcqAnswer,
  examSubmitted,
  onSubmitExam,
  onResetExam,
  essayAnswers,
  onChangeEssayAnswer,
  essayScores,
  onChangeEssayScore,
}) => {
  const [subTab, setSubTab] = useState<'mcq' | 'essay'>('mcq');
  const [revealedEssays, setRevealedEssays] = useState<Record<number, boolean>>({});

  const answeredMcqCount = Object.keys(mcqAnswers).length;
  const correctMcqCount = MCQ_QUESTIONS.filter(
    (q) => mcqAnswers[q.id] === q.correctIndex
  ).length;
  const mcqScore100 = correctMcqCount * 5;
  const essayTotalScore = ESSAY_QUESTIONS.reduce(
    (sum, q) => sum + (essayScores[q.id] ?? 0),
    0
  );

  const showMcqFeedback = quizMode === 'practice' || examSubmitted;

  const handleOptionClick = (questionId: number, optionIdx: number, correctIdx: number) => {
    if (quizMode === 'exam' && examSubmitted) return;
    onSelectMcqAnswer(questionId, optionIdx);
    if (quizMode === 'practice') {
      if (optionIdx === correctIdx) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playWrong();
      }
    } else {
      soundEngine.playClick();
    }
  };

  const handleSubmitExamClick = () => {
    onSubmitExam();
    soundEngine.playComplete();
  };

  const handleResetClick = () => {
    soundEngine.playClick();
    onResetExam();
  };

  const toggleEssayReveal = (id: number) => {
    soundEngine.playFlip();
    setRevealedEssays((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToQuestion = (id: number) => {
    soundEngine.playClick();
    const el = document.getElementById(`mcq-item-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Exam Header Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">
              Chapter 8 模擬測驗（選擇題 20 題 ＋ 問答題 3 題）
            </h2>
            <p className="text-sm text-slate-600">
              練習模式於點選選項後立即播放答題音效與顯示詳解；測驗模式於全部作答交卷後統一計分。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* SubTab Switch */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSubTab('mcq');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subTab === 'mcq'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                第一部分：選擇題（20題）
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSubTab('essay');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subTab === 'essay'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                第二部分：問答題（3題）
              </button>
            </div>
          </div>
        </div>

        {/* Mode & Score Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-500">作答模式：</span>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onChangeQuizMode('practice');
                }}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizMode === 'practice'
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                即時練習模式
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onChangeQuizMode('exam');
                }}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizMode === 'exam'
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                正式模擬考試
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
            <span className="font-mono-tabular">
              選擇題進度：{answeredMcqCount} / 20
            </span>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span className="font-mono-tabular">
              選擇題得分：{showMcqFeedback ? `${mcqScore100} / 100 分` : '交卷後顯示'}
            </span>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span className="font-mono-tabular">
              問答題自評：{essayTotalScore} / 30 分
            </span>
            <button
              type="button"
              onClick={handleResetClick}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-md text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重設測驗</span>
            </button>
          </div>
        </div>
      </div>

      {/* Part 1: 20 MCQs */}
      {subTab === 'mcq' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Questions List */}
          <div className="lg:col-span-9 space-y-5">
            {MCQ_QUESTIONS.map((q) => {
              const selected = mcqAnswers[q.id];
              const hasAnswered = selected !== undefined;
              const isCorrect = hasAnswered && selected === q.correctIndex;

              return (
                <article
                  key={q.id}
                  id={`mcq-item-${q.id}`}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-tabular font-semibold text-slate-900">
                        第 {q.id} 題
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>頁次 {q.pageRef}</span>
                    </div>

                    {showMcqFeedback && hasAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>答對 (+5分)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>答錯（正解：{OPTION_LETTERS[q.correctIndex]}）</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 leading-relaxed">
                    {q.question}
                  </h3>

                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isSelected = selected === idx;
                      const isTargetCorrect = q.correctIndex === idx;

                      let btnStyle =
                        'bg-white border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-slate-800';

                      if (showMcqFeedback && hasAnswered) {
                        if (isTargetCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
                        } else if (isSelected && !isTargetCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-600 text-rose-950';
                        } else {
                          btnStyle = 'bg-white border-slate-200 text-slate-500';
                        }
                      } else if (isSelected) {
                        btnStyle =
                          'bg-slate-900 border-slate-900 text-white font-medium';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleOptionClick(q.id, idx, q.correctIndex)}
                          className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-mono-tabular font-semibold shrink-0">
                            ({OPTION_LETTERS[idx]})
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {showMcqFeedback && hasAnswered && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">教材解析：</span>
                      {q.explanation}
                    </div>
                  )}
                </article>
              );
            })}

            {quizMode === 'exam' && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {examSubmitted ? `正式測驗已交卷：${mcqScore100} / 100 分` : '完成選擇題作答後請點擊交卷'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    目前已作答 {answeredMcqCount} / 20 題。交卷後將立即計算總分並顯示每題解析。
                  </p>
                </div>
                {!examSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitExamClick}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>交卷並計算成績</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetClick}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>重新作答</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Sticky Navigator */}
          <aside className="lg:col-span-3 lg:sticky lg:top-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">題號答題卡（20題）</h3>
              <span className="text-xs font-mono-tabular text-slate-600">
                {answeredMcqCount}/20
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {MCQ_QUESTIONS.map((q) => {
                const ans = mcqAnswers[q.id];
                const answered = ans !== undefined;
                const correct = answered && ans === q.correctIndex;

                let cellClass = 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50';
                if (showMcqFeedback && answered) {
                  cellClass = correct
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold'
                    : 'bg-rose-50 border-rose-600 text-rose-800 font-semibold';
                } else if (answered) {
                  cellClass = 'bg-slate-900 border-slate-900 text-white font-semibold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => scrollToQuestion(q.id)}
                    className={`h-9 rounded-md border text-xs font-mono-tabular transition-colors cursor-pointer ${cellClass}`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-3">
              <div>每題 5 分，滿分 100 分</div>
              <div>切換「第二部分：問答題」繼續完成 3 題申論。</div>
            </div>
          </aside>
        </div>
      )}

      {/* Part 2: 3 Essay Questions */}
      {subTab === 'essay' && (
        <div className="space-y-6">
          {ESSAY_QUESTIONS.map((q) => {
            const text = essayAnswers[q.id] ?? '';
            const revealed = Boolean(revealedEssays[q.id]);
            const matchedKeywords = q.keywords.filter((kw) =>
              text.toLowerCase().includes(kw.toLowerCase())
            );
            const currentScore = essayScores[q.id] ?? 0;

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs text-slate-500">
                      問答題 {q.id} / 3 · 教材頁次 {q.pageRef} · 配分 10 分
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">{q.title}</h3>
                  </div>
                  <span className="text-xs font-mono-tabular text-slate-600">
                    關鍵字命中：{matchedKeywords.length} / {q.keywords.length}
                  </span>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">{q.prompt}</p>

                <div className="space-y-2">
                  <label
                    htmlFor={`essay-input-${q.id}`}
                    className="block text-xs font-medium text-slate-600"
                  >
                    學生作答欄（自動儲存於本機，將納入 PDF 報告輸出）
                  </label>
                  <textarea
                    id={`essay-input-${q.id}`}
                    rows={5}
                    value={text}
                    onChange={(e) => onChangeEssayAnswer(q.id, e.target.value)}
                    placeholder="請依 Chapter 8 教材重點輸入完整作答..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                  />
                </div>

                {/* Keyword Checklist */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="font-medium text-slate-700">核心關鍵詞檢核：</span>
                  {q.keywords.map((kw, idx) => {
                    const hit = text.toLowerCase().includes(kw.toLowerCase());
                    return (
                      <span
                        key={kw}
                        className={hit ? 'text-emerald-700 font-semibold' : 'text-slate-400'}
                      >
                        {hit ? `✓ ${kw}` : `○ ${kw}`}
                        {idx < q.keywords.length - 1 ? ' · ' : ''}
                      </span>
                    );
                  })}
                </div>

                {/* Actions & Self-Grading */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => toggleEssayReveal(q.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {revealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>隱藏參考答案</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>顯示參考答案與評分重點</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2 text-xs">
                    <label htmlFor={`essay-score-${q.id}`} className="text-slate-600 font-medium">
                      自我評分（0–10分）：
                    </label>
                    <input
                      id={`essay-score-${q.id}`}
                      type="number"
                      min={0}
                      max={10}
                      value={currentScore}
                      onChange={(e) => {
                        const val = Math.max(0, Math.min(10, Number(e.target.value) || 0));
                        soundEngine.playSave();
                        onChangeEssayScore(q.id, val);
                      }}
                      className="w-20 px-2.5 py-1.5 border border-slate-300 rounded-md font-mono-tabular text-slate-900"
                    />
                  </div>
                </div>

                {revealed && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-900">評分指標</div>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {q.rubricPoints.map((rp, i) => (
                          <li key={i}>• {rp}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-slate-200 pt-3 space-y-1.5">
                      <div className="text-xs font-bold text-emerald-800">參考解答</div>
                      <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                        {q.referenceAnswer}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
