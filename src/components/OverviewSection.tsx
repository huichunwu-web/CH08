import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, Compass } from 'lucide-react';
import { MarkEmblem } from './MarkEmblem';
import { soundEngine } from '../utils/sound';

export type ActiveTab = 'overview' | 'flashcards' | 'exam' | 'scenarios' | 'report';

interface OverviewSectionProps {
  onNavigate: (tab: ActiveTab) => void;
  masteredCount: number;
  totalFlashcards: number;
  mcqAnsweredCount: number;
  mcqCorrectCount: number;
  essayAnsweredCount: number;
  scenarioCompletedSteps: number;
  scenarioTotalSteps: number;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigate,
  masteredCount,
  totalFlashcards,
  mcqAnsweredCount,
  mcqCorrectCount,
  essayAnsweredCount,
  scenarioCompletedSteps,
  scenarioTotalSteps,
}) => {
  const handleNav = (tab: ActiveTab) => {
    soundEngine.playClick();
    onNavigate(tab);
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner - Two-column asymmetric layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-xl p-6 lg:p-10">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Chapter 8 教材單元</span>
              <span aria-hidden="true">·</span>
              <span>食品優良標章及認證驗證</span>
              <span aria-hidden="true">·</span>
              <span>共 14 頁核心內容</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
              掌握台灣與國際食品驗證體系，從認證架構到實務判斷
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              本研習系統完整收錄第 8 章重點：三大標章分類、認證與驗證機構分工、ISO 22000／FSSC 22000／SQF／BRC 國際標準、TQF／CAS／HACCP 全國性規範、校園午餐 3章1Q、地方性 GHP 與健康食品雙軌審查。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleNav('flashcards')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>開始學習字卡</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleNav('exam')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              <span>進入模擬測驗</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('scenarios')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>演練情境分析</span>
            </button>
          </div>
        </div>

        {/* Visual Emblem Showcase Grid */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500 mb-4">本單元涵蓋代表性標章與架構</div>
          <div className="grid grid-cols-4 gap-4 items-center justify-items-center py-2">
            <MarkEmblem kind="tqf" className="w-14 h-14" />
            <MarkEmblem kind="cas" className="w-14 h-14" />
            <MarkEmblem kind="haccp" className="w-14 h-14" />
            <MarkEmblem kind="fssc22000" className="w-14 h-14" />
            <MarkEmblem kind="sqf" className="w-14 h-14" />
            <MarkEmblem kind="brc" className="w-14 h-14" />
            <MarkEmblem kind="threeoneq" className="w-14 h-14" />
            <MarkEmblem kind="health" className="w-14 h-14" />
          </div>
          <div className="border-t border-slate-200 pt-4 mt-4 flex items-center justify-between text-xs text-slate-600">
            <span>認證單位：政府機關、TAF</span>
            <span aria-hidden="true">·</span>
            <span>驗證單位：食工所、TQF、CAS</span>
          </div>
        </div>
      </section>

      {/* Progress KPI Row */}
      <section aria-label="學習進度摘要" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => handleNav('flashcards')}
          className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">01 · 學習字卡精熟度</div>
          <div className="mt-2 text-2xl font-bold text-slate-900 font-mono-tabular">
            {masteredCount} / {totalFlashcards}
          </div>
          <div className="mt-1 text-xs text-slate-600">14 張核心概念正反翻轉字卡</div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('exam')}
          className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">02 · 模擬選擇題進度</div>
          <div className="mt-2 text-2xl font-bold text-slate-900 font-mono-tabular">
            {mcqAnsweredCount} / 20
          </div>
          <div className="mt-1 text-xs text-slate-600">
            目前已答對 {mcqCorrectCount} 題（含即時音效）
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('exam')}
          className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">03 · 問答題作答進度</div>
          <div className="mt-2 text-2xl font-bold text-slate-900 font-mono-tabular">
            {essayAnsweredCount} / 3
          </div>
          <div className="mt-1 text-xs text-slate-600">含關鍵字即時檢核與評分參考</div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('scenarios')}
          className="text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">04 · 實務情境分析</div>
          <div className="mt-2 text-2xl font-bold text-slate-900 font-mono-tabular">
            {scenarioCompletedSteps} / {scenarioTotalSteps}
          </div>
          <div className="mt-1 text-xs text-slate-600">4 大食品稽核與外銷決策案例</div>
        </button>
      </section>

      {/* Core Knowledge Framework Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Chapter 8 重點架構速覽</h2>
            <p className="text-sm text-slate-600 mt-1">
              對照課本第 2 頁至第 14 頁整理，便於測驗前快速複習各制度差異。
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleNav('report')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>查看成績與輸出 PDF 報告</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-500">層級一 · 國際性驗證標章</div>
            <h3 className="text-base font-bold text-slate-900">外銷與國際供應鏈通行證</h3>
            <ul className="text-sm text-slate-600 space-y-1.5 leading-relaxed">
              <li>ISO 22000：通過後一般加附授予 HACCP</li>
              <li>FSSC 22000：以 ISO 22000 為基礎，獲 GFSI 認可</li>
              <li>SQF：安全品質食品（基本原則 + HACCP + 品質體系）</li>
              <li>BRC：大英國協特有，評估英國零售商自有品牌</li>
            </ul>
          </div>

          <div className="space-y-2 md:border-l md:border-slate-200 md:pl-6">
            <div className="text-xs font-semibold text-slate-500">層級二 · 全國性驗證標章</div>
            <h3 className="text-base font-bold text-slate-900">國內食品管理與 3章1Q</h3>
            <ul className="text-sm text-slate-600 space-y-1.5 leading-relaxed">
              <li>TQF：2015/9/23 廢止食品 GMP 後接手，微笑 YUMMY</li>
              <li>CAS：農委會主政，須以國產農產品為原料，自願參加</li>
              <li>HACCP：食藥署主政，無標章僅驗證，7 大業別強制辦理</li>
              <li>3章1Q：學校午餐必買（TAP、有機、CAS ＋ 追溯 QR）</li>
            </ul>
          </div>

          <div className="space-y-2 md:border-l md:border-slate-200 md:pl-6">
            <div className="text-xs font-semibold text-slate-500">層級三 · 地方性與其他驗證</div>
            <h3 className="text-base font-bold text-slate-900">餐飲衛生、環境與保健食品</h3>
            <ul className="text-sm text-slate-600 space-y-1.5 leading-relaxed">
              <li>GHP 優良餐廳：地方衛生局辦理餐飲衛生分級評核（優／良）</li>
              <li>有機食品：行政院農委會主政，核可驗證機構共 11 個</li>
              <li>綠色餐廳：行政院環保署、各縣市政府環保局主政</li>
              <li>健康食品：食藥署主政，分個案（A字）與規格標準（規字）</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
