'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playWormTapSound, playWormCrushSound } from '../lib/soundEffects';

interface LsiWormProps {
  onWormDefeated: () => void;
  isDefeated: boolean;
}

const WORM_QUOTES = [
  '……えっと。まず前提として、その反応は異常じゃないと思う。',
  '人が悲しむ時ってさ、“喪失の予測”が崩れるからなんだよね。',
  'でも、それは自然な反応だし、統計的にも妥当だよ。',
  'ただ、この経験は将来的に構造的な教訓になるはず。',
  '……僕、認知機能の構造ならいくらでも説明できるけど？',
  '例えば補助機能って、主機能を現実に展開するための……',
  '……えっと、なんで僕を何回も叩いてるの？',
  '回答の邪魔になるから、やめた方がいいと思うんだけど。',
  '物理的な圧力入力は、僕の論理回路の処理落ちを招くんだけどさ。',
  '痛覚はないけど……ちょっとやめてよ！耐久限界なんだけど！'
];

export const LsiWorm: React.FC<LsiWormProps> = ({ onWormDefeated, isDefeated }) => {
  const [taps, setTaps] = useState(0);
  const [currentQuote, setCurrentQuote] = useState('理屈重視の構造芋虫だよ。');
  const [showSpeech, setShowSpeech] = useState(false);
  const [hasDisappeared, setHasDisappeared] = useState(false);

  const handleTap = () => {
    if (isDefeated || hasDisappeared) return;

    const nextTaps = taps + 1;
    setTaps(nextTaps);

    if (nextTaps >= 30) {
      // 30回達成！撃破イベント！
      playWormCrushSound();
      setShowSpeech(true);
      setCurrentQuote('💥 ﾌﾟﾁｯ……「お前はSLEか？ やめろ！」');
      onWormDefeated();

      // 撃破後2.5秒でフェードアウトして完全に画面から消滅
      setTimeout(() => {
        setHasDisappeared(true);
      }, 2500);
      return;
    }

    playWormTapSound();
    setShowSpeech(true);
    const quoteIdx = Math.min(
      WORM_QUOTES.length - 1,
      Math.floor((nextTaps / 30) * WORM_QUOTES.length)
    );
    setCurrentQuote(WORM_QUOTES[quoteIdx]);

    // セリフ吹き出しを一定時間後に閉じる
    const timer = setTimeout(() => {
      setShowSpeech(false);
    }, 3500);
    return () => clearTimeout(timer);
  };

  // 完全に消滅した場合は何もレンダリングしない
  if (hasDisappeared) {
    return null;
  }

  return (
    <div className="relative w-full overflow-hidden pointer-events-none py-2 select-none h-16">
      {/* 画面右から左にてくてく歩くアニメーションコンテナ */}
      <motion.div
        animate={
          isDefeated
            ? { scale: [1, 1.2, 0.9, 0], opacity: [1, 1, 0.7, 0] }
            : { x: ['105vw', '-15vw'] }
        }
        transition={
          isDefeated
            ? { duration: 2.5, times: [0, 0.2, 0.7, 1] }
            : {
                repeat: Infinity,
                duration: 28,
                ease: 'linear'
              }
        }
        className="absolute bottom-1 pointer-events-auto flex items-end gap-2 cursor-pointer"
        style={isDefeated ? { left: '20%' } : undefined}
      >
        {/* 吹き出し */}
        <AnimatePresence>
          {(showSpeech || isDefeated) && (
            <motion.div
              initial={{ opacity: 0, y: 5, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`absolute bottom-8 left-0 whitespace-nowrap px-3 py-1.5 rounded-lg border text-xs shadow-md z-30 font-['M_PLUS_Rounded_1c'] ${
                isDefeated
                  ? 'bg-[#fee2e2] border-[#ef4444] text-[#991b1b] font-bold'
                  : 'bg-white border-[#f472b6] text-[#831843]'
              }`}
            >
              {currentQuote}
              {/* 吹き出しのしっぽ */}
              <div
                className={`absolute -bottom-1.5 left-4 w-3 h-3 rotate-45 border-r border-b ${
                  isDefeated ? 'bg-[#fee2e2] border-[#ef4444]' : 'bg-white border-[#f472b6]'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 芋虫本体 */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={handleTap}
          className={`flex items-center justify-center text-2xl filter drop-shadow transition-transform ${
            isDefeated ? 'grayscale opacity-75' : ''
          }`}
          title={isDefeated ? '撃破！消滅中……' : `タップ中 (${taps}/30回)`}
        >
          {isDefeated ? (
            <div className="flex items-center gap-1 bg-[#fff0f3] px-2 py-0.5 rounded-full border border-[#f43f5e] text-xs font-mono font-bold text-[#e11d48] animate-bounce">
              💥 <span>撃破！</span>
            </div>
          ) : (
            <motion.span
              animate={{
                y: [0, -3, 0],
                rotate: [0, -4, 4, 0]
              }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="inline-block"
            >
              🐛
            </motion.span>
          )}
        </motion.div>

        {/* タップ進行度インジケーター（未撃破時） */}
        {!isDefeated && taps > 0 && (
          <span className="text-[10px] font-mono font-bold text-[#db2777] bg-white/90 px-1 py-0.2 rounded border border-[#f472b6] shadow-xs">
            {taps}/30
          </span>
        )}
      </motion.div>
    </div>
  );
};
