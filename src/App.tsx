import React, { useEffect, useState } from 'react';
import { FileDown, Volume2, VolumeX } from 'lucide-react';
import { FLASHCARDS, MCQ_QUESTIONS, SCENARIO_CASES } from './data/ch08Data';
import { ActiveTab, OverviewSection } from './components/OverviewSection';
import { FlashcardSection } from './components/FlashcardSection';
import { MockExamSection, QuizMode } from './components/MockExamSection';
import { ScenarioSection } from './components/ScenarioSection';
import { PdfReportSection } from './components/PdfReportSection';
import { soundEngine } from './utils/sound';

const STORAGE_KEY = 'ch08_food_cert_learner_v1';

interface PersistedState {
  studentId: string;
  studentName: string;
  masteredIds: string[];
  quizMode: QuizMode;
  mcqAnswers: Record<number, number>;
  examSubmitted: boolean;
  essayAnswers: Record<number, string>;
  essayScores: Record<number, number>;
  scenarioAnswers: Record<string, number>;
  scenarioNotes: Record<string, string>;
}

const DEFAULT_STATE: PersistedState = {
  studentId: '',
  studentName: '',
  masteredIds: [],
  quizMode: 'practice',
  mcqAnswers: {},
  examSubmitted: false,
  essayAnswers: {},
  essayScores: {},
  scenarioAnswers: {},
  scenarioNotes: {},
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'overview', label: '總覽導引' },
  { id: 'flashcards', label: '學習字卡' },
  { id: 'exam', label: '模擬測驗' },
  { id: 'scenarios', label: '情境分析' },
  { id: 'report', label: 'PDF 輸出' },
];

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    soundEngine.isEnabled()
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const handleNavClick = (tab: ActiveTab) => {
    soundEngine.playClick();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  const toggleMastered = (id: string) => {
    setState((prev) => {
      const exists = prev.masteredIds.includes(id);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((x) => x !== id)
          : [...prev.masteredIds, id],
      };
    });
  };

  const mcqAnsweredCount = Object.keys(state.mcqAnswers).length;
  const mcqCorrectCount = Object.entries(state.mcqAnswers).filter(([qId, idx]) => {
    return idx === getCorrectIndexById(Number(qId));
  }).length;

  const essayAnsweredCount = Object.values(state.essayAnswers).filter(
    (v) => v.trim().length > 0
  ).length;

  const scenarioTotalSteps = SCENARIO_CASES.reduce(
    (sum, c) => sum + c.steps.length,
    0
  );
  const scenarioCompletedSteps = Object.keys(state.scenarioAnswers).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="no-print bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            食安認證研習室
          </button>

          {/* Zone 2: 5 Single-line Nav Links */}
          <nav
            aria-label="主功能導覽"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-emerald-700 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('report')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>輸出 PDF 報告</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Strip */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto">
        <div className="flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Learner Profile & Audio Workspace Toolbar */}
      <section
        aria-label="學生資料與音效控制列"
        className="no-print bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="student-id-input"
                className="text-xs font-semibold text-slate-600 whitespace-nowrap"
              >
                學號
              </label>
              <input
                id="student-id-input"
                type="text"
                value={state.studentId}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, studentId: e.target.value }))
                }
                placeholder="輸入學號"
                className="w-36 px-3 py-1.5 text-xs border border-slate-300 rounded-md font-mono-tabular text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="student-name-input"
                className="text-xs font-semibold text-slate-600 whitespace-nowrap"
              >
                姓名
              </label>
              <input
                id="student-name-input"
                type="text"
                value={state.studentName}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, studentName: e.target.value }))
                }
                placeholder="輸入學生姓名"
                className="w-36 px-3 py-1.5 text-xs border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-emerald-700"
              />
            </div>

            <span className="hidden sm:inline text-xs text-slate-400">
              自動儲存於本機並同步至報告
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                soundEnabled
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                  : 'bg-slate-100 border-slate-300 text-slate-600'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>答題音效：開啟</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>答題音效：靜音</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => soundEngine.playCorrect()}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              試聽答對音效
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {activeTab === 'overview' && (
          <OverviewSection
            onNavigate={handleNavClick}
            masteredCount={state.masteredIds.length}
            totalFlashcards={FLASHCARDS.length}
            mcqAnsweredCount={mcqAnsweredCount}
            mcqCorrectCount={mcqCorrectCount}
            essayAnsweredCount={essayAnsweredCount}
            scenarioCompletedSteps={scenarioCompletedSteps}
            scenarioTotalSteps={scenarioTotalSteps}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardSection
            masteredIds={state.masteredIds}
            onToggleMastered={toggleMastered}
          />
        )}

        {activeTab === 'exam' && (
          <MockExamSection
            quizMode={state.quizMode}
            onChangeQuizMode={(mode) =>
              setState((prev) => ({ ...prev, quizMode: mode }))
            }
            mcqAnswers={state.mcqAnswers}
            onSelectMcqAnswer={(questionId, optionIndex) =>
              setState((prev) => ({
                ...prev,
                mcqAnswers: { ...prev.mcqAnswers, [questionId]: optionIndex },
              }))
            }
            examSubmitted={state.examSubmitted}
            onSubmitExam={() =>
              setState((prev) => ({ ...prev, examSubmitted: true }))
            }
            onResetExam={() =>
              setState((prev) => ({
                ...prev,
                mcqAnswers: {},
                examSubmitted: false,
                essayAnswers: {},
                essayScores: {},
              }))
            }
            essayAnswers={state.essayAnswers}
            onChangeEssayAnswer={(questionId, text) =>
              setState((prev) => ({
                ...prev,
                essayAnswers: { ...prev.essayAnswers, [questionId]: text },
              }))
            }
            essayScores={state.essayScores}
            onChangeEssayScore={(questionId, score) =>
              setState((prev) => ({
                ...prev,
                essayScores: { ...prev.essayScores, [questionId]: score },
              }))
            }
          />
        )}

        {activeTab === 'scenarios' && (
          <ScenarioSection
            scenarioAnswers={state.scenarioAnswers}
            onSelectScenarioOption={(stepId, optionIndex) =>
              setState((prev) => ({
                ...prev,
                scenarioAnswers: {
                  ...prev.scenarioAnswers,
                  [stepId]: optionIndex,
                },
              }))
            }
            scenarioNotes={state.scenarioNotes}
            onChangeScenarioNote={(scenarioId, note) =>
              setState((prev) => ({
                ...prev,
                scenarioNotes: { ...prev.scenarioNotes, [scenarioId]: note },
              }))
            }
            onResetScenarios={() =>
              setState((prev) => ({
                ...prev,
                scenarioAnswers: {},
                scenarioNotes: {},
              }))
            }
          />
        )}

        {activeTab === 'report' && (
          <PdfReportSection
            studentId={state.studentId}
            studentName={state.studentName}
            onChangeStudentId={(studentId) =>
              setState((prev) => ({ ...prev, studentId }))
            }
            onChangeStudentName={(studentName) =>
              setState((prev) => ({ ...prev, studentName }))
            }
            masteredIds={state.masteredIds}
            mcqAnswers={state.mcqAnswers}
            essayAnswers={state.essayAnswers}
            essayScores={state.essayScores}
            scenarioAnswers={state.scenarioAnswers}
            scenarioNotes={state.scenarioNotes}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>教材依據：Chapter 8 食品優良標章及認證驗證</span>
          <span>支援學習字卡 · 20題選擇＋3題問答模擬測驗 · 情境分析 · 答題音效 · PDF 輸出</span>
        </div>
      </footer>
    </div>
  );
}

// Helper for Overview KPI accurate score lookup
function getCorrectIndexById(id: number): number {
  const found = MCQ_QUESTIONS.find((q) => q.id === id);
  return found ? found.correctIndex : -1;
}
