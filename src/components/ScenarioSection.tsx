import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { SCENARIO_CASES } from '../data/ch08Data';
import { MarkEmblem } from './MarkEmblem';
import { soundEngine } from '../utils/sound';

interface ScenarioSectionProps {
  scenarioAnswers: Record<string, number>;
  onSelectScenarioOption: (stepId: string, optionIndex: number) => void;
  scenarioNotes: Record<string, string>;
  onChangeScenarioNote: (scenarioId: string, note: string) => void;
  onResetScenarios: () => void;
}

export const ScenarioSection: React.FC<ScenarioSectionProps> = ({
  scenarioAnswers,
  onSelectScenarioOption,
  scenarioNotes,
  onChangeScenarioNote,
  onResetScenarios,
}) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(SCENARIO_CASES[0].id);

  const activeCase =
    SCENARIO_CASES.find((c) => c.id === activeCaseId) ?? SCENARIO_CASES[0];

  const totalSteps = SCENARIO_CASES.reduce((sum, c) => sum + c.steps.length, 0);
  const completedSteps = Object.keys(scenarioAnswers).length;
  const correctSteps = SCENARIO_CASES.reduce((sum, c) => {
    return (
      sum +
      c.steps.filter((s) => {
        const chosen = scenarioAnswers[s.id];
        return chosen !== undefined && s.options[chosen]?.isCorrect;
      }).length
    );
  }, 0);

  const handleChoose = (stepId: string, idx: number, isCorrect: boolean) => {
    onSelectScenarioOption(stepId, idx);
    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">實務情境分析演練</h2>
          <p className="text-sm text-slate-600">
            模擬食品廠品保、食安顧問、團膳營養師等現場決策情境，將第 8 章標章規範應用於真實案例。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
          <span className="font-mono-tabular">
            完成進度：{completedSteps} / {totalSteps} 題
          </span>
          <span aria-hidden="true" className="text-slate-300">|</span>
          <span className="font-mono-tabular">
            判斷正確：{correctSteps} 題
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onResetScenarios();
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重設情境</span>
          </button>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SCENARIO_CASES.map((sc) => {
          const isActive = sc.id === activeCase.id;
          const caseAnswered = sc.steps.filter(
            (s) => scenarioAnswers[s.id] !== undefined
          ).length;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveCaseId(sc.id);
              }}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                isActive
                  ? 'bg-emerald-50 border-emerald-600 text-slate-900'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{sc.role}</span>
                <span className="font-mono-tabular">
                  {caseAnswered}/{sc.steps.length}
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 line-clamp-1">
                {sc.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Case Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Background Panel */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-4">
            <MarkEmblem kind={activeCase.emblem} className="w-16 h-16 shrink-0" />
            <div>
              <div className="text-xs text-slate-500">
                擔任角色：{activeCase.role} · 頁次 {activeCase.pageRefs}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                {activeCase.title}
              </h3>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500">情境背景說明</div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeCase.background}
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-2">
            <label
              htmlFor={`scenario-note-${activeCase.id}`}
              className="block text-xs font-semibold text-slate-700"
            >
              個人情境分析筆記（將輸出至 PDF 報告）
            </label>
            <textarea
              id={`scenario-note-${activeCase.id}`}
              rows={4}
              value={scenarioNotes[activeCase.id] ?? ''}
              onChange={(e) => onChangeScenarioNote(activeCase.id, e.target.value)}
              placeholder="記錄此案例的關鍵法規判別重點或處理流程..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>
        </aside>

        {/* Right Decision Steps */}
        <div className="lg:col-span-8 space-y-5">
          {activeCase.steps.map((step, sIdx) => {
            const chosen = scenarioAnswers[step.id];
            const hasChosen = chosen !== undefined;
            const chosenOption = hasChosen ? step.options[chosen] : undefined;

            return (
              <article
                key={step.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">
                    決策關卡 {sIdx + 1} / {activeCase.steps.length}
                  </span>
                  {chosenOption && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        chosenOption.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {chosenOption.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>判斷正確</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>需修正觀念</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-semibold text-slate-900 leading-relaxed">
                  {step.question}
                </h4>

                <div className="space-y-2.5">
                  {step.options.map((opt, idx) => {
                    const selected = chosen === idx;
                    let cls =
                      'bg-white border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-slate-800';
                    if (hasChosen) {
                      if (opt.isCorrect) {
                        cls = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
                      } else if (selected && !opt.isCorrect) {
                        cls = 'bg-rose-50 border-rose-600 text-rose-950';
                      } else {
                        cls = 'bg-white border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleChoose(step.id, idx, opt.isCorrect)}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">情境回饋：</span>
                    {chosenOption.feedback}
                  </div>
                )}
              </article>
            );
          })}

          {/* Case Takeaway Summary */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-slate-900">本案例核心結論：</span>
            {activeCase.takeaway}
          </div>
        </div>
      </div>
    </div>
  );
};
