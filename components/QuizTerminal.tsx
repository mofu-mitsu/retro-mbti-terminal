'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Question } from '../lib/types';
import { playRetroBeep } from '../lib/soundEffects';
import { ArrowLeft, Cpu, Activity, HelpCircle } from 'lucide-react';

interface QuizTerminalProps {
  currentQuestion: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId?: string;
  onSelectOption: (optionId: string, observationLog?: string, darlingComment?: string) => void;
  onPrev: () => void;
  observationLogs: string[];
}

export const QuizTerminal: React.FC<QuizTerminalProps> = ({
  currentQuestion,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onPrev,
  observationLogs
}) => {
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleOptionClick = (optionId: string) => {
    playRetroBeep(520, 'square', 0.08);
    const opt = currentQuestion.options.find((o) => o.id === optionId);
    onSelectOption(optionId, opt?.observationLog, opt?.darlingComment);
  };

  const handleSkipOrNeutral = React.useCallback(() => {
    playRetroBeep(440, 'triangle', 0.08);
    onSelectOption(
      'NONE',
      'VECTOR_NEUTRAL: Option Skipped (Neutral Balance Retained)',
      'ピンとこないのね？無理して選ばなくて大丈夫よ♡'
    );
  }, [onSelectOption]);

  // キーボードショートカット (A-H, 1-8)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      
      // 数字キー (1-8)
      const num = parseInt(key, 10);
      if (!isNaN(num) && num >= 1 && num <= currentQuestion.options.length) {
        const targetOpt = currentQuestion.options[num - 1];
        if (targetOpt) {
          playRetroBeep(520, 'square', 0.08);
          onSelectOption(targetOpt.id, targetOpt.observationLog, targetOpt.darlingComment);
          return;
        }
      }

      // 文字キー (A-H)
      if (optionLetters.includes(key)) {
        const targetOpt = currentQuestion.options.find((o) => o.id === key);
        if (targetOpt) {
          playRetroBeep(520, 'square', 0.08);
          onSelectOption(targetOpt.id, targetOpt.observationLog, targetOpt.darlingComment);
          return;
        }
      }

      // N キー または スペースでピンとこない
      if (key === 'N' || key === ' ') {
        handleSkipOrNeutral();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestion, onSelectOption, handleSkipOrNeutral]);

  const isEightOptions = currentQuestion.options.length > 4;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* レトロ端末外枠 */}
      <div className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-2xl shadow-[0_6px_0_0_#f4a8c1,0_12px_24px_rgba(219,39,119,0.1)] overflow-hidden">
        
        {/* コンソール上部ヘッダーバー */}
        <div className="bg-[#fce7f0] border-b-2 border-[#f9a8d4] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e] inline-block shadow-xs animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24] inline-block shadow-xs" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] inline-block shadow-xs" />
            <span className="font-mono text-xs font-bold text-[#831843] ml-1.5 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-[#db2777]" />
              <span>TERMINAL // {currentQuestion.categoryLabel}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#db2777]">
            <span>SEQ: {String(currentIndex + 1).padStart(2, '0')}/{String(totalQuestions).padStart(2, '0')}</span>
            <span className="hidden sm:inline bg-[#fbcfe8] px-1.5 py-0.5 rounded text-[11px] border border-[#f472b6]">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* プログレスバー */}
        <div className="w-full bg-[#fdf2f8] h-1.5 border-b border-[#fbcfe8]">
          <div
            className="bg-gradient-to-r from-[#f472b6] to-[#db2777] h-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 設問本体エリア */}
        <div className="p-4 sm:p-6">
          <div className="mb-4">
            <div className="inline-block px-2 py-0.5 mb-2 rounded bg-[#fbcfe8] text-[#9d174d] text-[11px] font-mono font-bold border border-[#f472b6]">
              QUESTION {currentIndex + 1}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#4a044e] font-['M_PLUS_Rounded_1c'] leading-relaxed">
              {currentQuestion.title}
            </h2>
            {currentQuestion.description && (
              <p className="text-xs text-[#9d174d] mt-1.5 font-medium leading-normal">
                {currentQuestion.description}
              </p>
            )}
          </div>

          {/* 選択肢ボタンリスト */}
          <div className={`my-4 ${isEightOptions ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2.5'}`}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
              const letter = optionLetters[idx] || option.id;

              return (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleOptionClick(option.id)}
                  className={`w-full text-left p-3 sm:p-3.5 rounded-xl border-2 transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#fce7f3] border-[#db2777] shadow-[0_3px_0_0_#be185d] translate-y-0.5'
                      : 'bg-white border-[#f9a8d4] hover:border-[#db2777] hover:bg-[#fff5f8] shadow-[0_3px_0_0_#fbcfe8]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`shrink-0 w-6 h-6 rounded-md font-mono font-bold text-xs flex items-center justify-center border shadow-xs transition-colors ${
                        isSelected
                          ? 'bg-[#db2777] text-white border-[#9d174d]'
                          : 'bg-[#fdf2f8] text-[#db2777] border-[#f472b6]'
                      }`}
                    >
                      {letter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-[13px] font-semibold text-[#4a044e] leading-snug">
                        {option.label}
                      </div>
                      {option.subLabel && (
                        <div className="text-[11px] text-[#9d174d] mt-1 font-normal opacity-90 leading-tight">
                          {option.subLabel}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* ピンとこない / 当てはまらないボタン */}
          <div className="my-3">
            <button
              onClick={handleSkipOrNeutral}
              className="w-full py-2.5 px-3 rounded-xl border border-dashed border-[#f472b6] bg-[#fff5f8] hover:bg-[#fce7f3] text-[#9d174d] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs active:translate-y-0.5"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#db2777]" />
              <span>どれもピンとこない / 当てはまらない（中立としてスキップ）</span>
            </button>
          </div>

          {/* 下部ナビゲーション */}
          <div className="flex items-center justify-between pt-3 border-t border-[#fbcfe8]">
            <button
              onClick={onPrev}
              disabled={currentIndex === 0}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-semibold font-mono transition-all cursor-pointer ${
                currentIndex === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400'
                  : 'bg-white border-[#f472b6] text-[#831843] hover:bg-[#fff5f8] shadow-[0_2px_0_0_#fbcfe8] active:translate-y-0.5'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>◀ 前の問題に戻る</span>
            </button>

            <span className="text-[10px] text-[#db2777] font-mono hidden sm:inline">
              キーボード: [1-{currentQuestion.options.length}] or [A-{['A','B','C','D','E','F','G','H'][currentQuestion.options.length-1]}]
            </span>
          </div>
        </div>

        {/* OBSERVATION LOG 観測コンソールモニター */}
        <div className="bg-[#2a131e] border-t-2 border-[#541f37] p-3 text-emerald-300 font-mono text-[11px] leading-relaxed">
          <div className="flex items-center justify-between border-b border-[#43192c] pb-1 mb-1.5 text-xs text-[#f472b6]">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 animate-pulse text-[#ec4899]" />
              <span className="font-bold">OBSERVATION LOG // COGNITIVE SCAN</span>
            </span>
            <span className="text-[9px] text-[#fbcfe8] opacity-70">REALTIME MATRIX</span>
          </div>

          <div className="space-y-0.5 min-h-[38px] overflow-hidden">
            {observationLogs.length > 0 ? (
              observationLogs.slice(-2).map((log, i) => (
                <div key={i} className="flex items-center gap-1 text-[#f9a8d4]">
                  <span className="text-[#db2777]">▶</span>
                  <span>{log}</span>
                </div>
              ))
            ) : (
              <div className="text-[#e2a8c4]/60 italic">
                Awaiting first response vector... Cognitive sensors calibrated.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
