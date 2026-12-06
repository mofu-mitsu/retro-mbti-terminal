'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Question } from '../lib/types';
import { playRetroBeep } from '../lib/soundEffects';
import { ArrowLeft, Timer, XCircle } from 'lucide-react';

interface SeCodingChallengeProps {
  question: Question;
  onSelectOption: (optionId: string, observationLog?: string, darlingComment?: string) => void;
  onPrev: () => void;
}

// 見本の対応表（記号 → 数字）
const KEY_MAP: Array<{ symbol: string; digit: number }> = [
  { symbol: '▲', digit: 3 },
  { symbol: '●', digit: 7 },
  { symbol: '■', digit: 1 },
  { symbol: '★', digit: 9 },
  { symbol: '◆', digit: 5 }
];

const TOTAL_ITEMS = 10;
const TIME_LIMIT_MS = 60000;

function makeSequence(): number[] {
  const seq: number[] = [];
  for (let i = 0; i < TOTAL_ITEMS; i++) {
    seq.push(Math.floor(Math.random() * KEY_MAP.length));
  }
  return seq;
}

export const SeCodingChallenge: React.FC<SeCodingChallengeProps> = ({ question, onSelectOption, onPrev }) => {
  const [sequence] = useState<number[]>(makeSequence);
  const [pos, setPos] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [flash, setFlash] = useState<'ok' | 'ng' | null>(null);
  const finishedRef = useRef(false);

  const finish = (bandId: string) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const opt = question.options.find((o) => o.id === bandId);
    onSelectOption(bandId, opt?.observationLog, opt?.darlingComment);
  };

  // 経過時間の表示と時間切れ判定
  useEffect(() => {
    if (startedAt === null) return;
    const iv = setInterval(() => {
      const el = Date.now() - startedAt;
      setElapsed(el);
      if (el >= TIME_LIMIT_MS) {
        clearInterval(iv);
        finish(pos >= 8 ? 'C' : 'D');
      }
    }, 100);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedAt, pos]);

  const handleDigit = (digit: number) => {
    if (finishedRef.current) return;
    if (startedAt === null) setStartedAt(Date.now());
    const expected = KEY_MAP[sequence[pos]].digit;
    if (digit === expected) {
      playRetroBeep(660, 'square', 0.05);
      setFlash('ok');
      const next = pos + 1;
      setPos(next);
      if (next >= TOTAL_ITEMS) {
        const totalMs = startedAt ? Date.now() - startedAt : 99999;
        const band = totalMs <= 20000 && mistakes <= 1 ? 'A' : totalMs <= 35000 && mistakes <= 3 ? 'B' : 'C';
        setTimeout(() => finish(band), 250);
      }
    } else {
      playRetroBeep(180, 'sawtooth', 0.08);
      setFlash('ng');
      setMistakes((m) => m + 1);
    }
    setTimeout(() => setFlash(null), 200);
  };

  const currentSymbol = pos < TOTAL_ITEMS ? KEY_MAP[sequence[pos]].symbol : '✓';

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-2xl shadow-[0_6px_0_0_#f4a8c1,0_12px_24px_rgba(219,39,119,0.1)] overflow-hidden">
        <div className="bg-[#fce7f0] border-b-2 border-[#f9a8d4] px-4 py-2 flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-[#831843]">
            TERMINAL // {question.categoryLabel}
          </span>
          <span className="flex items-center gap-1 font-mono text-xs font-bold text-[#db2777]">
            <Timer className="w-3.5 h-3.5" />
            {(elapsed / 1000).toFixed(1)}s / ミス {mistakes}
          </span>
        </div>

        <div className="p-4 sm:p-6">
          <div className="inline-block px-2 py-0.5 mb-2 rounded bg-[#fbcfe8] text-[#9d174d] text-[11px] font-mono font-bold border border-[#f472b6]">
            PRACTICE TEST
          </div>
          <h2 className="text-base sm:text-lg font-bold text-[#4a044e] leading-relaxed">{question.title}</h2>
          {question.description && (
            <p className="text-xs text-[#9d174d] mt-1.5 font-medium">{question.description}</p>
          )}

          {/* 見本の対応表 */}
          <div className="mt-4 bg-white border-2 border-[#f9a8d4] rounded-xl p-3">
            <div className="text-[11px] font-mono font-bold text-[#9d174d] mb-2">見本（記号 → 数字）</div>
            <div className="flex justify-between gap-2">
              {KEY_MAP.map((k) => (
                <div key={k.symbol} className="flex-1 text-center bg-[#fdf2f8] border border-[#fbcfe8] rounded-lg py-2">
                  <div className="text-xl leading-none">{k.symbol}</div>
                  <div className="font-mono font-bold text-[#db2777] mt-1">{k.digit}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 進捗 */}
          <div className="flex gap-1 mt-4">
            {sequence.map((s, i) => (
              <div
                key={i}
                className={`flex-1 h-2 rounded ${
                  i < pos ? 'bg-[#db2777]' : i === pos ? 'bg-[#f9a8d4] animate-pulse' : 'bg-[#fce7f3]'
                }`}
              />
            ))}
          </div>

          {/* 現在の記号 */}
          <div
            className={`mt-4 text-center text-6xl py-6 rounded-2xl border-2 transition-colors ${
              flash === 'ng'
                ? 'bg-[#fff1f2] border-[#f43f5e]'
                : flash === 'ok'
                  ? 'bg-[#ecfdf5] border-[#34d399]'
                  : 'bg-white border-[#f9a8d4]'
            }`}
          >
            {currentSymbol}
          </div>

          {/* 数字ボタン */}
          <div className="grid grid-cols-5 gap-2 mt-4">
            {KEY_MAP.map((k) => (
              <button
                key={k.digit}
                onClick={() => handleDigit(k.digit)}
                className="py-3 rounded-xl border-2 border-[#f472b6] bg-white hover:bg-[#fff5f8] active:translate-y-0.5 shadow-[0_3px_0_0_#fbcfe8] font-mono font-bold text-lg text-[#831843] cursor-pointer"
              >
                {k.digit}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#fbcfe8]">
            <button
              onClick={onPrev}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-semibold font-mono bg-white border-[#f472b6] text-[#831843] hover:bg-[#fff5f8] shadow-[0_2px_0_0_#fbcfe8] active:translate-y-0.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>◀ 前の問題に戻る</span>
            </button>
            <button
              onClick={() => finish('D')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-dashed border-[#f472b6] text-xs font-semibold text-[#9d174d] hover:bg-[#fff5f8] cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>やめる（正直にやめていい）</span>
            </button>
          </div>
          <p className="text-[10px] text-[#9d174d] font-mono mt-2 text-right">
            {pos}/{TOTAL_ITEMS} 完了
          </p>
        </div>
      </div>
    </div>
  );
};
