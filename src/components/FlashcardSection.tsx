import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  Circle,
} from 'lucide-react';
import { FLASHCARDS, FlashcardItem } from '../data/ch08Data';
import { MarkEmblem } from './MarkEmblem';
import { soundEngine } from '../utils/sound';

interface FlashcardSectionProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

type CategoryFilter = '全部' | FlashcardItem['category'];

const CATEGORIES: CategoryFilter[] = [
  '全部',
  '認證與分類',
  '國際性標章',
  '全國性與3章1Q',
  '地方與其他驗證',
];

export const FlashcardSection: React.FC<FlashcardSectionProps> = ({
  masteredIds,
  onToggleMastered,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('全部');
  const [cardOrder, setCardOrder] = useState<string[]>(() => FLASHCARDS.map((c) => c.id));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    const map = new Map(FLASHCARDS.map((c) => [c.id, c]));
    return cardOrder
      .map((id) => map.get(id))
      .filter((c): c is FlashcardItem => Boolean(c))
      .filter((c) => (category === '全部' ? true : c.category === category));
  }, [category, cardOrder]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];
  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

  const handleFlip = () => {
    soundEngine.playFlip();
    setIsFlipped((prev) => !prev);
  };

  const handlePrev = () => {
    soundEngine.playClick();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredCards.length - 1));
  };

  const handleNext = () => {
    soundEngine.playClick();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev < filteredCards.length - 1 ? prev + 1 : 0));
  };

  const handleShuffle = () => {
    soundEngine.playFlip();
    const copy = [...cardOrder];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCardOrder(copy);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleCategoryChange = (cat: CategoryFilter) => {
    soundEngine.playClick();
    setCategory(cat);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleToggleMaster = () => {
    if (!currentCard) return;
    if (!isMastered) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playClick();
    }
    onToggleMastered(currentCard.id);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        soundEngine.playFlip();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        soundEngine.playClick();
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev < filteredCards.length - 1 ? prev + 1 : 0));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        soundEngine.playClick();
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredCards.length - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredCards.length]);

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">學習字卡複習區</h2>
          <p className="text-sm text-slate-600">
            點擊卡片或按空白鍵翻面檢視重點，左右方向鍵切換上一張／下一張。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>隨機洗牌</span>
          </button>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      {currentCard && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Card Area */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <div className="flex items-center gap-2">
                <span>分類：{currentCard.category}</span>
                <span aria-hidden="true">·</span>
                <span>教材頁次：{currentCard.pageRef}</span>
              </div>
              <div className="font-mono-tabular font-medium text-slate-700">
                第 {safeIndex + 1} / {filteredCards.length} 張
              </div>
            </div>

            <div className="perspective-1200">
              <div
                role="button"
                tabIndex={0}
                onClick={handleFlip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleFlip();
                  }
                }}
                aria-label={`學習字卡：${currentCard.frontTitle}，點擊翻面`}
                className={`relative w-full min-h-[380px] transition-transform duration-500 transform-style-3d cursor-pointer ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-xs font-medium text-slate-500">
                      正面提問 · 點擊翻面查看詳解
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        isMastered ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isMastered ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>已精熟</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" />
                          <span>待複習</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center my-auto py-6 space-y-5">
                    <MarkEmblem kind={currentCard.emblem} className="w-24 h-24" />
                    <div className="space-y-2 max-w-xl">
                      <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 text-balance">
                        {currentCard.frontTitle}
                      </h3>
                      <p className="text-base text-slate-600 leading-relaxed">
                        {currentCard.frontSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-700 pt-2 border-t border-slate-100">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>點擊卡片或按 Space 翻看解答</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white border border-emerald-600 rounded-xl p-8 flex flex-col justify-between overflow-y-auto">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <div className="text-xs font-semibold text-emerald-700">
                      核心解答 · {currentCard.frontTitle}
                    </div>
                    <div className="text-xs text-slate-500 font-mono-tabular">
                      {currentCard.pageRef}
                    </div>
                  </div>

                  <div className="space-y-4 my-auto py-4">
                    <p className="text-base font-semibold text-slate-900 leading-relaxed">
                      {currentCard.backSummary}
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                      {currentCard.keyPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold shrink-0">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">考點提醒：</span>
                      {currentCard.examTip}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>點擊卡片翻回正面</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>上一張</span>
                </button>
                <button
                  type="button"
                  onClick={handleFlip}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>{isFlipped ? '看正面問題' : '翻看解答'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>下一張</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleMaster}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMastered
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isMastered ? '已標記為精熟' : '標記已精熟'}</span>
              </button>
            </div>
          </div>

          {/* Right Directory List */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">字卡目錄索引</h3>
              <span className="text-xs font-mono-tabular text-slate-600">
                已精熟 {masteredIds.length}/{FLASHCARDS.length}
              </span>
            </div>
            <div className="space-y-1.5 max-h-[390px] overflow-y-auto pr-1">
              {filteredCards.map((card, idx) => {
                const active = idx === safeIndex;
                const done = masteredIds.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCurrentIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'bg-emerald-50 border-emerald-600 text-slate-900 font-semibold'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="truncate">
                      {idx + 1}. {card.frontTitle}
                    </span>
                    <span
                      className={`shrink-0 font-medium ${
                        done ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {done ? '✓ 精熟' : card.pageRef}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
