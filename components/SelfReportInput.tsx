'use client';

import React, { useMemo } from 'react';
import { parseSelfReportedType } from '../lib/mbtiLogic';
import { Tag, CheckCircle2, HelpCircle } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faKeyboard } from '@fortawesome/free-solid-svg-icons';

interface SelfReportInputProps {
  value: string;
  onChange: (val: string) => void;
}

export const SelfReportInput: React.FC<SelfReportInputProps> = ({ value, onChange }) => {
  const parsed = useMemo(() => parseSelfReportedType(value), [value]);

  return (
    <div className="w-full bg-[#fffbfa] border-2 border-[#f472b6] rounded-xl p-3.5 shadow-[0_3px_0_0_#fbcfe8] my-3">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label className="text-xs font-bold text-[#831843] flex items-center gap-1.5 font-['DotGothic16',monospace]">
          <FontAwesomeIcon icon={faKeyboard} className="text-[#db2777]" />
          自認タイプ記入欄（自由記述）
        </label>
        <span className="text-[10px] text-[#9d174d] bg-[#fce7f3] px-2 py-0.5 rounded font-mono border border-[#fbcfe8]">
          任意 / スキップ可
        </span>
      </div>

      <p className="text-[11px] text-[#831843] mb-2 leading-relaxed">
        現在の自認や迷っているタイプをご自由に入力してください。（例: INTJ, INTP 5w4, たぶんINFJかINTJ, ILI, 直観優勢 など）
      </p>

      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="例: INTJ 5w6 / たぶんINTPかも..."
          className="w-full px-3 py-2 text-sm bg-white border-2 border-[#f9a8d4] rounded-lg focus:outline-hidden focus:border-[#db2777] focus:ring-2 focus:ring-[#fbcfe8] font-mono text-[#4a044e] placeholder:text-[#f472b6]/60 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.03)]"
        />
      </div>

      {/* 裏側で自動抽出されたMBTIのリアルタイムプレビュー */}
      {value.trim().length > 0 && (
        <div className="mt-2 pt-2 border-t border-[#fce7f3] flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-[#db2777]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="font-bold">抽出推定: {parsed.extracted}</span>
          </div>
          <span className="text-[10px] text-[#9d174d] opacity-80">{parsed.details}</span>
        </div>
      )}
    </div>
  );
};
