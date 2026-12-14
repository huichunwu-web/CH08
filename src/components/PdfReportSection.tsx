import React, { useRef, useState } from 'react';
import { Download, FileCheck2, Printer } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import {
  ESSAY_QUESTIONS,
  FLASHCARDS,
  MCQ_QUESTIONS,
  SCENARIO_CASES,
} from '../data/ch08Data';
import { soundEngine } from '../utils/sound';

interface PdfReportSectionProps {
  studentId: string;
  studentName: string;
  onChangeStudentId: (val: string) => void;
  onChangeStudentName: (val: string) => void;
  masteredIds: string[];
  mcqAnswers: Record<number, number>;
  essayAnswers: Record<number, string>;
  essayScores: Record<number, number>;
  scenarioAnswers: Record<string, number>;
  scenarioNotes: Record<string, string>;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PdfReportSection: React.FC<PdfReportSectionProps> = ({
  studentId,
  studentName,
  onChangeStudentId,
  onChangeStudentName,
  masteredIds,
  mcqAnswers,
  essayAnswers,
  essayScores,
  scenarioAnswers,
  scenarioNotes,
}) => {
  const reportContainerRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string>('');

  const mcqAnswered = Object.keys(mcqAnswers).length;
  const mcqCorrect = MCQ_QUESTIONS.filter(
    (q) => mcqAnswers[q.id] === q.correctIndex
  ).length;
  const mcqScore100 = mcqCorrect * 5;
  const essayScoreTotal = ESSAY_QUESTIONS.reduce(
    (sum, q) => sum + (essayScores[q.id] ?? 0),
    0
  );

  const scenarioTotalSteps = SCENARIO_CASES.reduce(
    (sum, c) => sum + c.steps.length,
    0
  );
  const scenarioAnsweredSteps = Object.keys(scenarioAnswers).length;
  const scenarioCorrectSteps = SCENARIO_CASES.reduce((sum, c) => {
    return (
      sum +
      c.steps.filter((s) => {
        const chosen = scenarioAnswers[s.id];
        return chosen !== undefined && s.options[chosen]?.isCorrect;
      }).length
    );
  }, 0);

  const todayStr = new Date().toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const handleDownloadPdf = async () => {
    if (!reportContainerRef.current) return;
    setIsExporting(true);
    setExportStatus('正在產生 A4 PDF 報告，請稍候...');
    soundEngine.playClick();

    try {
      const blocks = Array.from(
        reportContainerRef.current.querySelectorAll<HTMLElement>('[data-pdf-block]')
      );

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 12;
      const printableWidth = pageWidth - margin * 2;
      let cursorY = margin;

      for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];
        const canvas = await html2canvas(block, {
          scale: 2,
          backgroundColor: '#ffffff',
          useCORS: true,
          logging: false,
        });

        const imgData = canvas.toDataURL('image/png');
        const imgHeight = (canvas.height * printableWidth) / canvas.width;

        if (cursorY + imgHeight > pageHeight - margin && cursorY > margin) {
          pdf.addPage();
          cursorY = margin;
        }

        pdf.addImage(imgData, 'PNG', margin, cursorY, printableWidth, imgHeight);
        cursorY += imgHeight + 5;
      }

      const safeId = (studentId || '未填寫學號').trim();
      const safeName = (studentName || '未填寫姓名').trim();
      const fileName = `CH08_食品優良標章學習報告_${safeId}_${safeName}.pdf`;
      pdf.save(fileName);
      soundEngine.playComplete();
      setExportStatus(`已成功下載：${fileName}`);
    } catch (err) {
      console.error('PDF export failed:', err);
      soundEngine.playWrong();
      setExportStatus('PDF 自動匯出失敗，請改用右側「瀏覽器列印 / 另存 PDF」按鈕。');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Control Bar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">
              學習成效總結與 PDF 報告輸出
            </h2>
            <p className="text-sm text-slate-600">
              自動彙整學生學號、姓名、字卡精熟進度、20 題選擇題、3 題問答題與情境分析結果。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? '正在生成 PDF...' : '下載 PDF 學習報告'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>瀏覽器列印 / 另存 PDF</span>
            </button>
          </div>
        </div>

        {/* Quick student info check */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
          <div className="space-y-1">
            <label htmlFor="report-student-id" className="text-xs font-medium text-slate-600">
              確認輸出學號
            </label>
            <input
              id="report-student-id"
              type="text"
              value={studentId}
              onChange={(e) => onChangeStudentId(e.target.value)}
              placeholder="例如：B11204012"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:border-emerald-700"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="report-student-name" className="text-xs font-medium text-slate-600">
              確認輸出姓名
            </label>
            <input
              id="report-student-name"
              type="text"
              value={studentName}
              onChange={(e) => onChangeStudentName(e.target.value)}
              placeholder="例如：陳怡君"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        {exportStatus && (
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span>{exportStatus}</span>
          </div>
        )}
      </div>

      {/* Printable / Exportable A4 Report Document */}
      <div
        ref={reportContainerRef}
        className="print-only-area max-w-[900px] mx-auto space-y-6"
      >
        {/* Block 1: Header & Score Summary */}
        <section
          data-pdf-block
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-6"
        >
          <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Chapter 8 · 食品優良標章及認證驗證
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">
                數位學習與模擬測驗成果報告
              </h3>
            </div>
            <div className="text-xs text-slate-600 font-mono-tabular">
              輸出日期：{todayStr}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="text-xs text-slate-500">學生學號</div>
              <div className="font-bold text-slate-900 font-mono-tabular mt-1">
                {studentId.trim() || '（尚未填寫）'}
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="text-xs text-slate-500">學生姓名</div>
              <div className="font-bold text-slate-900 mt-1">
                {studentName.trim() || '（尚未填寫）'}
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="text-xs text-slate-500">選擇題得分（20題）</div>
              <div className="font-bold text-emerald-700 font-mono-tabular mt-1">
                {mcqScore100} / 100 分
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="text-xs text-slate-500">問答題自評（3題）</div>
              <div className="font-bold text-emerald-700 font-mono-tabular mt-1">
                {essayScoreTotal} / 30 分
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700 border-t border-slate-100 pt-4">
            <div>
              學習字卡精熟進度：
              <span className="font-semibold font-mono-tabular text-slate-900">
                {masteredIds.length} / {FLASHCARDS.length} 張
              </span>
            </div>
            <div>
              選擇題作答完成：
              <span className="font-semibold font-mono-tabular text-slate-900">
                {mcqAnswered} / 20 題（答對 {mcqCorrect} 題）
              </span>
            </div>
            <div>
              情境分析演練：
              <span className="font-semibold font-mono-tabular text-slate-900">
                {scenarioAnsweredSteps} / {scenarioTotalSteps} 關（正確 {scenarioCorrectSteps} 關）
              </span>
            </div>
          </div>
        </section>

        {/* Block 2: MCQ 1-10 */}
        <section
          data-pdf-block
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-4"
        >
          <h4 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
            一、模擬選擇題作答紀錄（第 1–10 題）
          </h4>
          <div className="divide-y divide-slate-100">
            {MCQ_QUESTIONS.slice(0, 10).map((q) => {
              const ans = mcqAnswers[q.id];
              const answered = ans !== undefined;
              const isCorrect = answered && ans === q.correctIndex;
              return (
                <div key={q.id} className="py-2.5 text-xs space-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-medium text-slate-900">
                      {q.id}. {q.question}
                    </span>
                    <span
                      className={`shrink-0 font-mono-tabular font-semibold ${
                        !answered
                          ? 'text-slate-400'
                          : isCorrect
                          ? 'text-emerald-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {!answered
                        ? '未作答'
                        : isCorrect
                        ? `✓ ${OPTION_LETTERS[ans]}`
                        : `✕ 選${OPTION_LETTERS[ans]} / 正解${OPTION_LETTERS[q.correctIndex]}`}
                    </span>
                  </div>
                  {answered && !isCorrect && (
                    <div className="text-slate-600 pl-3">解析：{q.explanation}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Block 3: MCQ 11-20 */}
        <section
          data-pdf-block
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-4"
        >
          <h4 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
            一、模擬選擇題作答紀錄（第 11–20 題）
          </h4>
          <div className="divide-y divide-slate-100">
            {MCQ_QUESTIONS.slice(10, 20).map((q) => {
              const ans = mcqAnswers[q.id];
              const answered = ans !== undefined;
              const isCorrect = answered && ans === q.correctIndex;
              return (
                <div key={q.id} className="py-2.5 text-xs space-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-medium text-slate-900">
                      {q.id}. {q.question}
                    </span>
                    <span
                      className={`shrink-0 font-mono-tabular font-semibold ${
                        !answered
                          ? 'text-slate-400'
                          : isCorrect
                          ? 'text-emerald-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {!answered
                        ? '未作答'
                        : isCorrect
                        ? `✓ ${OPTION_LETTERS[ans]}`
                        : `✕ 選${OPTION_LETTERS[ans]} / 正解${OPTION_LETTERS[q.correctIndex]}`}
                    </span>
                  </div>
                  {answered && !isCorrect && (
                    <div className="text-slate-600 pl-3">解析：{q.explanation}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Block 4: Essay Questions (3 items) */}
        <section
          data-pdf-block
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-5"
        >
          <h4 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
            二、模擬問答題作答內容（共 3 題）
          </h4>
          <div className="space-y-5">
            {ESSAY_QUESTIONS.map((q) => {
              const text = (essayAnswers[q.id] ?? '').trim();
              const score = essayScores[q.id] ?? 0;
              return (
                <div key={q.id} className="space-y-2 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900">{q.title}</span>
                    <span className="font-mono-tabular text-emerald-700 font-semibold">
                      自評：{score} / 10 分
                    </span>
                  </div>
                  <div className="text-xs text-slate-600">{q.prompt}</div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                    <span className="font-semibold text-slate-900">學生作答：</span>
                    {text || '（尚未填寫作答內容）'}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Block 5: Scenario Analysis Summary */}
        <section
          data-pdf-block
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-5"
        >
          <h4 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
            三、情境分析演練與個人筆記摘要
          </h4>
          <div className="space-y-4">
            {SCENARIO_CASES.map((sc) => {
              const answered = sc.steps.filter(
                (s) => scenarioAnswers[s.id] !== undefined
              ).length;
              const correct = sc.steps.filter((s) => {
                const idx = scenarioAnswers[s.id];
                return idx !== undefined && s.options[idx]?.isCorrect;
              }).length;
              const note = (scenarioNotes[sc.id] ?? '').trim();

              return (
                <div key={sc.id} className="space-y-1.5 border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {sc.title}（{sc.role}）
                    </span>
                    <span className="font-mono-tabular text-slate-700">
                      作答 {answered}/{sc.steps.length} · 正確 {correct}
                    </span>
                  </div>
                  <div className="text-slate-600">核心結論：{sc.takeaway}</div>
                  {note && (
                    <div className="bg-slate-50 border border-slate-200 rounded-md p-2.5 text-slate-800 whitespace-pre-line">
                      <span className="font-semibold">學習筆記：</span>
                      {note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
