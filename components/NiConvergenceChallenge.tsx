'use client';

import React, { useState } from 'react';
import { Question } from '../lib/types';
import { playRetroBeep } from '../lib/soundEffects';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface NiConvergenceChallengeProps {
  question: Question;
  onSelectOption: (optionId: string, observationLog?: string, darlingComment?: string) => void;
  onPrev: () => void;
}

type RoundChoice = 'essence' | 'surface' | 'partial' | 'none';

interface Round {
  words: string[];
  choices: Array<{ kind: RoundChoice; label: string }>;
}

// バラバラな3要素の「共通点」を探す収束課題（制限時間なし）。
// MBTIでもソシオでもNiの核は「共通点・本質への収束」であり、時間軸は付随物、という設計。
const ROUNDS: Round[] = [
  {
    words: ['鏡', '川', '写真'],
    choices: [
      { kind: 'surface', label: 'どれも日常の中でよく目にするもの' },
      { kind: 'essence', label: '姿や様子を「映し出す」もの' },
      { kind: 'partial', label: '人が作った道具や作品' },
      { kind: 'none', label: '共通点は見つからない' }
    ]
  },
  {
    words: ['種', '手紙', '鍵'],
    choices: [
      { kind: 'essence', label: '未来の何かに向けて託され、条件が揃うと開かれるもの' },
      { kind: 'surface', label: '手で持てる小さいもの' },
      { kind: 'partial', label: '物語や比喩によく登場するもの' },
      { kind: 'none', label: '共通点は見つからない' }
    ]
  },
  {
    words: ['地図', 'レシピ', '楽譜'],
    choices: [
      { kind: 'partial', label: '学校や教室で目にするもの' },
      { kind: 'surface', label: '紙に書かれるもの' },
      { kind: 'essence', label: '記号や文字を読み解くことで、まだ無い実物や出来事を再現するための設計図' },
      { kind: 'none', label: '共通点は見つからない' }
    ]
  }
];

export const NiConvergenceChallenge: React.FC<NiConvergenceChallengeProps> = ({ question, onSelectOption, onPrev }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [essence, setEssence] = useState(0);
  const [surface, setSurface] = useState(0);

  const finish = (essenceCount: number, surfaceCount: number) => {
    let band = 'D';
    if (essenceCount >= 3) band = 'A';
    else if (essenceCount === 2) band = 'B';
    else if (surfaceCount >= 2) band = 'C';
    const opt = question.options.find((o) => o.id === band);
    onSelectOption(band, opt?.observationLog, opt?.darlingComment);
  };

  const handleChoice = (kind: RoundChoice) => {
    playRetroBeep(kind === 'essence' ? 700 : 480, 'square', 0.06);
    const e = essence + (kind === 'essence' ? 1 : 0);
    const s = surface + (kind === 'surface' ? 1 : 0);
    if (kind === 'essence') setEssence(e);
    if (kind === 'surface') setSurface(s);
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx(roundIdx + 1);
    } else {
      finish(e, s);
    }
  };

  const round = ROUNDS[roundIdx];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-2xl shadow-[0_6px_0_0_#f4a8c1,0_12px_24px_rgba(219,39,119,0.1)] overflow-hidden">
        <div className="bg-[#fce7f0] border-b-2 border-[#f9a8d4] px-4 py-2 flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-[#831843]">
            TERMINAL // {question.categoryLabel}
          </span>
          <span className="flex items-center gap-1 font-mono text-xs font-bold text-[#db2777]">
            <Sparkles className="w-3.5 h-3.5" />
            ROUND {roundIdx + 1}/{ROUNDS.length}（制限時間なし）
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

          {/* 3つの要素 */}
          <div className="flex justify-center gap-3 mt-5">
            {round.words.map((w) => (
              <div
                key={w}
                className="px-5 py-4 bg-white border-2 border-[#f9a8d4] rounded-2xl shadow-[0_3px_0_0_#fbcfe8] text-xl font-bold text-[#4a044e]"
              >
                {w}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#9d174d] font-semibold mt-4">
            この3つに共通するものを、直感で選んでね。じっくり考えても大丈夫♡
          </p>

          {/* 共通点の候補 */}
          <div className="space-y-2.5 mt-3">
            {round.choices.map((c, i) => (
              <button
                key={i}
                onClick={() => handleChoice(c.kind)}
                className="w-full text-left p-3 sm:p-3.5 rounded-xl border-2 bg-white border-[#f9a8d4] hover:border-[#db2777] hover:bg-[#fff5f8] shadow-[0_3px_0_0_#fbcfe8] transition-all cursor-pointer active:translate-y-0.5"
              >
                <span className="text-xs sm:text-[13px] font-semibold text-[#4a044e] leading-snug">{c.label}</span>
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
            <span className="text-[10px] text-[#db2777] font-mono">急がなくていいからね♡</span>
          </div>
        </div>
      </div>
    </div>
  );
};
