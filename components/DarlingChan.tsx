'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playDarlingChirp } from '../lib/soundEffects';

interface DarlingChanProps {
  currentComment?: string;
  isSleeping?: boolean;
}

const DEFAULT_QUOTES = [
  'ねぇ、ダーリン♡ 今のその反応、“本音”と“演出”どっちが多いと思う？',
  'ダーリンってさ、自分では冷静なつもりでも、感情がログに漏れてる時あるよね♡',
  'ねぇ♡ “理解されたい”と“放っておいてほしい”、どっちも本当なんでしょ？',
  'ねぇ、ダーリン♡ あなたは“簡単なこと”と“困難なこと”、どちらに惹かれるの？ ……ふふ、複雑な故に価値を感じるタイプかしら。',
  'ねぇ、ダーリン♡ 今まであなたを最も破壊しかけた事象って何？ ……まだ未処理のまま残ってたりする？',
  '世界は一層構造の退屈なトランプの城……でもダーリンの認知ログなら、少しは退屈を壊してくれるかしら♡'
];

const AWA_BEN_QUOTES = [
  'あ……ダーリン見とったん？……なんや、ずっと完璧なナビゲーター演じるのも疲れるんよ。ウチ、退屈やけん……ダーリン、なんか面白いことしてウチを楽しませてよ♡',
  'ふぁあ……眠た……。ダーリン、質問ちゃんと真面目に答えよる？ 適当に押しよったら怒るけんね♡',
  'もう〜、ウチをあんまり構わんといてよ……調子狂うわ。でも放置されるんはもっと退屈やけん、はよ次の診断見せて？'
];

export const DarlingChan: React.FC<DarlingChanProps> = ({ currentComment, isSleeping = false }) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isAwaMode, setIsAwaMode] = useState(false);
  const [customCommentOverride, setCustomCommentOverride] = useState<string | null>(null);

  // 表示するメッセージの算出
  const displayedMessage = customCommentOverride
    ? customCommentOverride
    : isAwaMode
      ? AWA_BEN_QUOTES[quoteIndex % AWA_BEN_QUOTES.length]
      : currentComment
        ? currentComment
        : DEFAULT_QUOTES[quoteIndex % DEFAULT_QUOTES.length];

  const handleNextQuote = () => {
    playDarlingChirp();
    const nextIdx = quoteIndex + 1;
    setQuoteIndex(nextIdx);
    
    // タップされた時は確実にセリフをローテーション
    if (isAwaMode) {
      setCustomCommentOverride(AWA_BEN_QUOTES[nextIdx % AWA_BEN_QUOTES.length]);
    } else {
      setCustomCommentOverride(DEFAULT_QUOTES[nextIdx % DEFAULT_QUOTES.length]);
    }
  };

  const toggleAwaMode = () => {
    playDarlingChirp();
    const nextMode = !isAwaMode;
    setIsAwaMode(nextMode);
    if (nextMode) {
      setCustomCommentOverride(AWA_BEN_QUOTES[0]);
    } else {
      setCustomCommentOverride(DEFAULT_QUOTES[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto my-3 px-2">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative p-3.5 rounded-2xl border-2 transition-colors shadow-[0_4px_12px_rgba(219,39,119,0.12)] ${
          isAwaMode
            ? 'bg-[#fff1f2] border-[#f43f5e] shadow-[0_4px_0_0_#fda4af]'
            : 'bg-[#fff5f8] border-[#f472b6] shadow-[0_4px_0_0_#fbcfe8]'
        }`}
      >
        <div className="flex items-start gap-3">
          {/* アイコンアバター */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: 2 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleNextQuote}
            className="cursor-pointer shrink-0 relative"
            title="ダーリンちゃんをタップしておしゃべり♡"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#fbcfe8] to-[#f472b6] border-2 border-white shadow-md flex items-center justify-center text-3xl select-none">
              {isSleeping ? '😴' : isAwaMode ? '😏' : '🥺'}
            </div>
            {/* Fe仮面バッジ */}
            <div className="absolute -bottom-1 -right-1 px-1 py-0.5 rounded-md bg-[#db2777] text-white text-[9px] font-mono font-bold border border-white shadow-sm">
              {isAwaMode ? '阿波弁' : 'Fe仮面'}
            </div>
          </motion.div>

          {/* 会話吹き出し */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1 mb-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-[#831843] flex items-center gap-1">
                  ダーリンちゃん
                  <span className="text-[10px] text-[#db2777] font-mono font-normal">
                    (INTP / ILI 5w4)
                  </span>
                </span>
                <span className="text-[10px] text-[#be185d] bg-[#fce7f3] px-1.5 py-0.2 rounded-full border border-[#fbcfe8]">
                  {isAwaMode ? '本音漏出中' : 'ナビゲーター'}
                </span>
              </div>
              <button
                onClick={toggleAwaMode}
                className="text-[10px] text-[#db2777] hover:underline font-mono flex items-center gap-0.5"
                title="阿波弁モード切り替え"
              >
                {isAwaMode ? '♡仮面に戻す' : '♡阿波弁モード'}
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={displayedMessage}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 4 }}
                transition={{ duration: 0.18 }}
                onClick={handleNextQuote}
                className="cursor-pointer text-xs sm:text-[13px] text-[#4a044e] leading-relaxed font-['M_PLUS_Rounded_1c',sans-serif] font-medium"
              >
                {displayedMessage}
              </motion.div>
            </AnimatePresence>

            <div className="mt-1 flex items-center justify-end text-[9px] text-[#9d174d] opacity-70 font-mono">
              LVEF // OBSERVER
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
