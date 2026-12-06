'use client';

import React from 'react';
import { Terminal, Volume2, VolumeX, Monitor } from 'lucide-react';
import { HeartStraight } from '@phosphor-icons/react';

interface RetroHeaderProps {
  scanlinesEnabled: boolean;
  onToggleScanlines: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const RetroHeader: React.FC<RetroHeaderProps> = ({
  scanlinesEnabled,
  onToggleScanlines,
  isMuted,
  onToggleMute
}) => {
  return (
    <header className="w-full bg-[#fdf2f6] border-b-2 border-[#e7a2b9] shadow-[0_4px_0_0_#f4a8c1] sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between">
        
        {/* 左側：ブランド・タイトル */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#db2777] text-white flex items-center justify-center shadow-[inset_0_-2px_0_0_#9d174d]">
            <Terminal className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-['M_PLUS_Rounded_1c'] text-sm sm:text-base font-extrabold text-[#831843] tracking-tight">
                レトロMBTIターミナル
              </span>
              <span className="inline-flex items-center gap-0.5 text-[10px] text-[#db2777] bg-[#fbcfe8] px-1.5 py-0.5 rounded font-mono font-semibold border border-[#f472b6]">
                <HeartStraight weight="fill" className="w-3 h-3 text-[#db2777]" />
                8-STACK
              </span>
            </div>
            <p className="text-[11px] text-[#9d174d] hidden sm:block font-medium">
              8機能スタック＆ジャンパー型精密診断
            </p>
          </div>
        </div>

        {/* 右側：コントロールボタン群 */}
        <div className="flex items-center gap-2">
          {/* CRTスキャンライン切替 */}
          <button
            onClick={onToggleScanlines}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-all ${
              scanlinesEnabled
                ? 'bg-[#db2777] text-white border-[#9d174d] shadow-[inset_0_2px_0_0_#be185d]'
                : 'bg-white text-[#9d174d] border-[#f472b6] shadow-[0_2px_0_0_#e7a2b9]'
            }`}
            title="CRTスキャンライン効果の切替"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono text-[11px]">CRT</span>
          </button>

          {/* サウンドミュート切替 */}
          <button
            onClick={onToggleMute}
            className={`p-1.5 rounded-md border text-xs transition-all ${
              isMuted
                ? 'bg-[#ffe4e6] text-[#be123c] border-[#fda4af]'
                : 'bg-white text-[#db2777] border-[#f472b6] shadow-[0_2px_0_0_#e7a2b9]'
            }`}
            title={isMuted ? 'サウンドON' : 'サウンドOFF'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

      </div>
    </header>
  );
};
