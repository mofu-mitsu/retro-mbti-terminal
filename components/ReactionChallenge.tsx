'use client';

import React, { useState } from 'react';
import { Question } from '../lib/types';
import { analyzeReaction } from '../lib/reactionAnalysis';
import { playRetroBeep } from '../lib/soundEffects';
import { ArrowLeft, Send } from 'lucide-react';

interface ReactionChallengeProps {
  question: Question;
  onSelectOption: (optionId: string, observationLog?: string, darlingComment?: string) => void;
  onPrev: () => void;
  onReactionText: (text: string) => void;
}

// 最終ステップ：ダーリンちゃんのメッセージへの自由な返信（リアクション）を観測する。
// 「リアクションして」だけでは書きにくいので、具体的なメッセージへの返信形式にしている。
export function ReactionChallenge({ question, onSelectOption, onPrev, onReactionText }: ReactionChallengeProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    playRetroBeep(880, 'square', 0.08);
    const analysis = analyzeReaction(trimmed);
    onReactionText(trimmed);
    const opt = question.options.find((o) => o.id === analysis.optionId) || question.options[0];
    onSelectOption(opt.id, `${opt.observationLog || 'REACTION'} [${analysis.tags.join(', ')}]`, opt.darlingComment);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-2xl shadow-[0_6px_0_0_#f4a8c1,0_12px_24px_rgba(219,39,119,0.1)] overflow-hidden">
        <div className="bg-[#fce7f0] border-b-2 border-[#f9a8d4] px-4 py-2 flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-[#831843]">FINAL: REACTION</span>
          <span className="font-mono text-[11px] text-[#9d174d]">自由記述</span>
        </div>
        <div className="p-4 sm:p-6">
          <div className="inline-block px-2 py-0.5 mb-2 rounded bg-[#fbcfe8] text-[#9d174d] text-[11px] font-mono font-bold border border-[#f472b6]">
            {question.categoryLabel}
          </div>
          <h2 className="text-base sm:text-lg font-bold text-[#831843] leading-snug">{question.title}</h2>
          {question.description && (
            <div className="mt-3 bg-white border-2 border-[#f9a8d4] rounded-xl p-3 text-sm text-[#831843] leading-relaxed whitespace-pre-wrap">
              {question.description}
            </div>
          )}
          <p className="mt-3 text-xs text-[#9d174d]">
            ダーリンちゃんに対して、思いっきりリアクションしてみて。普段の返し方そのままで書くのが一番のデータだよ。
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="ここに返事を書いてね…"
            className="mt-2 w-full bg-white border-2 border-[#f9a8d4] rounded-xl p-3 text-sm text-[#831843] placeholder:text-[#d8a0b8] focus:outline-none focus:border-[#db2777]"
          />
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={onPrev}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-[#f9a8d4] text-[#9d174d] text-sm font-bold hover:bg-[#fce7f0]"
            >
              <ArrowLeft className="w-4 h-4" /> もどる
            </button>
            <button
              onClick={handleSubmit}
              disabled={!text.trim()}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[#db2777] text-white text-sm font-bold shadow-[0_3px_0_0_#9d174d] disabled:opacity-40 disabled:shadow-none hover:bg-[#be185d]"
            >
              <Send className="w-4 h-4" /> このノリで送信
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
