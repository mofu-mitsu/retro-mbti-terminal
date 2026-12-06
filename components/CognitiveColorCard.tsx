'use client';

import React from 'react';
import { Palette, Sparkles } from 'lucide-react';
import { CognitiveColorProfile } from '../lib/mbtiColor';

interface CognitiveColorCardProps {
  colorProfile: CognitiveColorProfile;
  mbtiType: string;
}

export const CognitiveColorCard: React.FC<CognitiveColorCardProps> = ({
  colorProfile,
  mbtiType
}) => {
  const {
    tfScore,
    snScore,
    hex,
    rgb,
    spectrumColors,
    isSpectrum,
    shapeType,
    closestColor,
    quadrantLabel,
    axisSummary
  } = colorProfile;

  const swatchBackground = isSpectrum
    ? `linear-gradient(135deg, ${spectrumColors[0]} 0%, ${spectrumColors[1]} 50%, ${spectrumColors[2]} 100%)`
    : hex;

  // 2D マンセル座標（X: T=0% -> F=100%, Y: N=上(0%) -> S=下(100%)）
  const markerLeftPct = Math.round(tfScore * 100);
  const markerTopPct = Math.round((1 - snScore) * 100);

  return (
    <div className="bg-gradient-to-br from-[#fff5fa] via-[#fffafc] to-[#fdf4ff] border-2 border-[#f472b6] rounded-xl p-4 shadow-xs space-y-4">
      {/* ヘッダー */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#fbcfe8] pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#831843]">
          <Palette className="w-4 h-4 text-[#db2777]" />
          <span>認知カラー解析（リトマス × マンセルモデル）</span>
        </div>
        <span className="text-[10px] font-mono font-bold text-[#9d174d] bg-white px-2 py-0.5 rounded border border-[#fbcfe8]">
          {quadrantLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* 左カラム：リトマス試験紙スウォッチ & RGB近似和名 */}
        <div className="bg-white/90 border border-[#fbcfe8] rounded-xl p-3.5 space-y-3">
          <div className="flex items-center gap-4">
            {/* J=四角形 / P=丸形、N=スペクトラム / S=単色、E/I=明度 */}
            <div className="relative shrink-0 flex items-center justify-center p-1.5 bg-[#fdf2f6] border border-[#fbcfe8] rounded-xl">
              <div
                className={`w-20 h-20 shadow-md border-2 border-white transition-all flex items-center justify-center ${
                  shapeType === 'circle' ? 'rounded-full' : 'rounded-lg'
                }`}
                style={{ background: swatchBackground }}
                title={`${mbtiType} 認知カラー (${hex})`}
              >
                <span className="text-[11px] font-mono font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] tracking-wider">
                  {mbtiType}
                </span>
              </div>
              <span className="absolute -bottom-1.5 -right-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#831843] text-white border border-white shadow-xs">
                {shapeType === 'circle' ? 'P:丸形' : 'J:四角'}
              </span>
            </div>

            {/* 近似カラー名・RGB/HEX */}
            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-[10px] font-mono text-[#9d174d] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#db2777]" />
                <span>RGB近似カラーネーム</span>
              </div>
              <div className="font-['M_PLUS_Rounded_1c'] text-lg font-black text-[#4a044e] leading-tight">
                {closestColor.jaName}
                <span className="text-[11px] font-normal text-[#9d174d] ml-1.5">
                  ({closestColor.reading})
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#be185d] font-semibold">
                {closestColor.enName}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-[10px]">
                <span className="px-1.5 py-0.5 rounded bg-[#fce7f3] text-[#831843] font-bold border border-[#f9a8d4]">
                  {hex}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                  RGB({rgb[0]}, {rgb[1]}, {rgb[2]})
                </span>
              </div>
            </div>
          </div>

          {/* リトマス試験紙バー (T:青 <-> 紫 <-> F:赤) */}
          <div className="space-y-1 pt-1 border-t border-[#fce7f3]">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold">
              <span className="text-blue-700">T 思考 (青)</span>
              <span className="text-purple-700">均衡 (紫)</span>
              <span className="text-rose-600">F 感情 (赤)</span>
            </div>
            <div className="relative h-3.5 rounded-full border border-[#e7a2b9] overflow-visible bg-gradient-to-r from-[#2563eb] via-[#8b5cf6] to-[#e11d48] shadow-inner">
              <div
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-[#4a044e] shadow-md ${
                  shapeType === 'circle' ? 'rounded-full' : 'rounded-xs'
                }`}
                style={{ left: `${markerLeftPct}%` }}
                title={`T/F バランス位置: ${markerLeftPct}%`}
              />
            </div>
          </div>
        </div>

        {/* 右カラム：2Dマンセル認知カラー座標 (X: T-F / Y: S-N) */}
        <div className="bg-white/90 border border-[#fbcfe8] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#831843] font-bold">
            <span>2Dマンセル認知座標 (S/N × T/F)</span>
            <span className="text-[#db2777]">
              {shapeType === 'circle' ? '● P型プロット' : '■ J型プロット'}
            </span>
          </div>

          <div className="relative px-4 py-3">
            {/* 上ラベル: N */}
            <div className="text-center text-[10px] font-mono font-bold text-emerald-700 mb-1">
              ▲ N 直観 (スペクトラム / 緑・紫)
            </div>

            <div className="flex items-center gap-1.5">
              {/* 左ラベル: T */}
              <div className="text-[10px] font-mono font-bold text-blue-700 shrink-0 leading-tight text-center">
                T<br />思<br />考
              </div>

              {/* 2Dカラー座標平面 */}
              <div
                className="relative flex-1 h-32 rounded-lg border-2 border-[#e7a2b9] overflow-hidden shadow-inner"
                style={{
                  background: `
                    radial-gradient(circle at 15% 18%, rgba(124, 58, 237, 0.58), transparent 58%),
                    radial-gradient(circle at 85% 18%, rgba(16, 185, 129, 0.55), transparent 58%),
                    radial-gradient(circle at 15% 85%, rgba(37, 99, 235, 0.52), transparent 58%),
                    radial-gradient(circle at 85% 85%, rgba(245, 158, 11, 0.55), transparent 58%),
                    linear-gradient(90deg, #dbeafe 0%, #f3e8ff 50%, #ffe4e6 100%)
                  `
                }}
              >
                {/* 十字軸ガイド */}
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#4a044e]/30 pointer-events-none" />
                <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#4a044e]/30 pointer-events-none" />

                {/* 4象限コーナーラベル */}
                <span className="absolute top-1 left-1.5 text-[9px] font-mono font-bold text-[#4c1d95]/80">
                  NT 紫
                </span>
                <span className="absolute top-1 right-1.5 text-[9px] font-mono font-bold text-[#065f46]/80">
                  NF 緑
                </span>
                <span className="absolute bottom-1 left-1.5 text-[9px] font-mono font-bold text-[#1e3a8a]/80">
                  SJ 青
                </span>
                <span className="absolute bottom-1 right-1.5 text-[9px] font-mono font-bold text-[#92400e]/80">
                  SP 黄/暖
                </span>

                {/* ユーザー座標マーカー */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
                  style={{ left: `${markerLeftPct}%`, top: `${markerTopPct}%` }}
                >
                  <div
                    className={`w-5 h-5 border-2 border-white shadow-[0_0_0_2px_#4a044e,0_2px_6px_rgba(0,0,0,0.3)] ${
                      shapeType === 'circle' ? 'rounded-full' : 'rounded-xs'
                    }`}
                    style={{ background: swatchBackground }}
                    title={`${mbtiType} (${closestColor.jaName})`}
                  />
                </div>
              </div>

              {/* 右ラベル: F */}
              <div className="text-[10px] font-mono font-bold text-rose-600 shrink-0 leading-tight text-center">
                F<br />感<br />情
              </div>
            </div>

            {/* 下ラベル: S */}
            <div className="text-center text-[10px] font-mono font-bold text-amber-700 mt-1">
              ▼ S 感覚 (単色 / 青・黄)
            </div>
          </div>
        </div>
      </div>

      {/* 4軸＋彩度エンコーディング解説 */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10px] font-mono">
        <div className="bg-white/85 border border-[#fbcfe8] rounded-lg px-2 py-1.5 text-[#831843]">
          <div className="text-[9px] text-[#db2777] font-bold">明度 [E / I]</div>
          <div className="truncate" title={axisSummary.lightnessLabel}>{axisSummary.lightnessLabel}</div>
        </div>
        <div className="bg-white/85 border border-[#fbcfe8] rounded-lg px-2 py-1.5 text-[#831843]">
          <div className="text-[9px] text-[#db2777] font-bold">質感 [S / N]</div>
          <div className="truncate" title={axisSummary.textureLabel}>{axisSummary.textureLabel}</div>
        </div>
        <div className="bg-white/85 border border-[#fbcfe8] rounded-lg px-2 py-1.5 text-[#831843]">
          <div className="text-[9px] text-[#db2777] font-bold">色相 [T / F]</div>
          <div className="truncate" title={axisSummary.hueLabel}>{axisSummary.hueLabel}</div>
        </div>
        <div className="bg-white/85 border border-[#fbcfe8] rounded-lg px-2 py-1.5 text-[#831843]">
          <div className="text-[9px] text-[#db2777] font-bold">輪郭 [J / P]</div>
          <div className="truncate" title={axisSummary.shapeLabel}>{axisSummary.shapeLabel}</div>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-white/85 border border-[#fbcfe8] rounded-lg px-2 py-1.5 text-[#831843]">
          <div className="text-[9px] text-[#db2777] font-bold">彩度 [分化度]</div>
          <div className="truncate" title={axisSummary.saturationLabel}>{axisSummary.saturationLabel}</div>
        </div>
      </div>
    </div>
  );
};
