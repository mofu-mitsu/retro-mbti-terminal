'use client';

import React from 'react';

interface LoadingScreenProps {
  kind: 'start' | 'end';
}

// 起動時と結果表示前に出すローディング画面。
// ダーリンちゃん風フェイスのSVG＋回るキラキラ＋ドットアニメーション。
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ kind }) => {
  const message = kind === 'start' ? 'ターミナル起動中' : '認知ログを解析中';

  return (
    <div className="fixed inset-0 z-[60] bg-[#fce7f0]/95 backdrop-blur-sm flex flex-col items-center justify-center gap-5">
      <div className="relative w-28 h-28">
        {/* 回るキラキラ（SVG） */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_5s_linear_infinite]">
          <g fill="#f472b6">
            <path d="M50 2 L53 10 L50 18 L47 10 Z" />
            <path d="M50 82 L53 90 L50 98 L47 90 Z" opacity="0.6" />
            <path d="M2 50 L10 47 L18 50 L10 53 Z" opacity="0.6" />
            <path d="M82 50 L90 47 L98 50 L90 53 Z" />
          </g>
        </svg>
        {/* ダーリンちゃんフェイス（SVG） */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-bounce" style={{ animationDuration: '1.2s' }}>
          <defs>
            <linearGradient id="darlingFace" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <rect x="14" y="14" width="72" height="72" rx="20" fill="url(#darlingFace)" stroke="#ffffff" strokeWidth="3" />
          {/* 目（🥺風：大きめの瞳＋ハイライト） */}
          <circle cx="37" cy="46" r="6.5" fill="#4a044e" />
          <circle cx="63" cy="46" r="6.5" fill="#4a044e" />
          <circle cx="39.5" cy="43" r="2.4" fill="#ffffff" />
          <circle cx="65.5" cy="43" r="2.4" fill="#ffffff" />
          {/* ほっぺ */}
          <ellipse cx="28" cy="60" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.9" />
          <ellipse cx="72" cy="60" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.9" />
          {/* 口 */}
          <path d="M45 62 Q50 66 55 62" stroke="#831843" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      <div className="font-mono text-sm font-bold text-[#831843] tracking-widest">
        {message}
        <span className="inline-flex ml-1">
          <span className="animate-pulse" style={{ animationDelay: '0s' }}>.</span>
          <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
        </span>
      </div>
      <div className="font-mono text-[10px] text-[#db2777] tracking-wider">
        {kind === 'start' ? 'COGNITIVE SENSORS CALIBRATING...' : '8-STACK ANALYSIS IN PROGRESS...'}
      </div>
    </div>
  );
};
