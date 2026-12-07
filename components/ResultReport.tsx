'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { MbtiResult, MachineLearningPrediction, CognitiveFunction } from '../lib/types';
import { TYPE_STACKS } from '../lib/mbtiLogic';
import { calculateCognitiveColor } from '../lib/mbtiColor';
import { playResultFanfare } from '../lib/soundEffects';
import { CognitiveColorCard } from './CognitiveColorCard';
import { 
  Award, Check, Copy, Share2, Download, RefreshCw, 
  Cpu, Heart, Sparkles, AlertCircle, FileText, Image as ImageIcon
} from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faHeartCrack, faWandMagicSparkles, faTableList } from '@fortawesome/free-solid-svg-icons';

// ユーザー提供のGoogle Apps Script Web App URL（バックグラウンドで自動送信）
const GAS_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbxW7ON28UjyvVb5ICeSxpHy-_DUChgDFCKwL84Jp2eriZJ9Cr4ZKLMJsYYqGmo5V-zZ/exec';

interface ResultReportProps {
  result: MbtiResult;
  mlPrediction: MachineLearningPrediction;
  selfReportedRaw: string;
  selfReportedExtracted: string;
  wormDefeated: boolean;
  onRestart: () => void;
  rawAnswers: Record<string, string>;
  reactionText?: string;
  durationSeconds: number;
}

export const ResultReport: React.FC<ResultReportProps> = ({
  result,
  mlPrediction,
  selfReportedRaw,
  selfReportedExtracted,
  wormDefeated,
  onRestart,
  rawAnswers,
  reactionText,
  durationSeconds
}) => {
  const [copied, setCopied] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [isExportingImage, setIsExportingImage] = useState(false);
  const [exportedImage, setExportedImage] = useState<string | null>(null);
  const [userRating, setUserRating] = useState<string>('合致している');
  const [ratingSubmitted, setRatingSubmitted] = useState(false);

  const reportCardRef = useRef<HTMLDivElement>(null);
  const colorProfile = React.useMemo(() => calculateCognitiveColor(result), [result]);

  const sendDataToGas = React.useCallback(async (feedbackText: string) => {
    try {
      const payload = {
        responseId: `RES-${Date.now().toString(36)}`,
        timestamp: new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
        selfReportedRaw,
        selfReportedExtracted,
        ruleResultType: result.type,
        isJumper: result.isJumper,
        stackFormula: `${result.primaryStack.dominant}-${result.primaryStack.auxiliary}-${result.primaryStack.tertiary}-${result.primaryStack.inferior}`,
        mlPredictionType: mlPrediction.predictedType,
        mlConfidence: mlPrediction.confidence,
        scores: {
          Ni: result.profiles.Ni.usage,
          Ne: result.profiles.Ne.usage,
          Si: result.profiles.Si.usage,
          Se: result.profiles.Se.usage,
          Ti: result.profiles.Ti.usage,
          Te: result.profiles.Te.usage,
          Fi: result.profiles.Fi.usage,
          Fe: result.profiles.Fe.usage
        },
        auxPainTarget: result.auxPainAnalysis.primaryPainFunction,
        auxPainScore: result.auxPainAnalysis.painSeverity,
        inferiorCandidate: result.inferiorVsBlindspotAnalysis.inferior,
        blindspotCandidate: result.inferiorVsBlindspotAnalysis.blindspot,
        measuredBlindspotCandidate: result.inferiorVsBlindspotAnalysis.measuredBlindspot,
        blindspotProbe: result.inferiorVsBlindspotAnalysis.blindspotProbe || '',
        reactionText: reactionText || '',
        wormDefeated,
        durationSeconds,
        userFeedback: feedbackText,
        answers: rawAnswers
      };

      await fetch(GAS_ENDPOINT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      // バックグラウンドのためサイレントにキャッチ
    }
  }, [
    selfReportedRaw,
    selfReportedExtracted,
    result,
    mlPrediction,
    wormDefeated,
    durationSeconds,
    rawAnswers
  ]);

  // 画面表示時にファンファーレと紙吹雪＆バックグラウンドデータ送信
  useEffect(() => {
    playResultFanfare();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#db2777', '#fbcfe8', '#f43f5e']
    });

    // バックグラウンドでGASへ自動送信（UIには出さない）
    sendDataToGas('初回完了');
  }, [sendDataToGas]);

  const handleFeedbackChange = (rating: string) => {
    setUserRating(rating);
    setRatingSubmitted(true);
    sendDataToGas(`実感評価更新: ${rating}`);
    setTimeout(() => setRatingSubmitted(false), 2000);
  };

  // サマリーテキスト生成
  const getSummaryText = () => {
    return `【レトロMBTIターミナル 診断結果】
■ 判定タイプ: ${result.type} (${result.subtypeName})
■ 認知構造: ${result.isJumper ? result.jumperTitle : '標準スタック型'}
■ 認知スタック: ${result.primaryStack.dominant} → ${result.primaryStack.auxiliary} → ${result.primaryStack.tertiary} → ${result.primaryStack.inferior}
■ 認知カラー: ${colorProfile.closestColor.jaName} (${colorProfile.hex}) [${colorProfile.shapeType === 'circle' ? 'P:丸形' : 'J:四角'}]
■ AI類似度: ${mlPrediction.predictedType} (${mlPrediction.confidence}%)
■ 補助欠損痛: ${result.auxPainAnalysis.primaryPainFunction}
■ 自認タイプ: ${selfReportedRaw || '未記入'}
#MBTI #心理機能 #認知診断`;
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(getSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // ナビゲーション共有（navigator.share）
  const handleNativeShare = async () => {
    const text = getSummaryText();
    const url = typeof window !== 'undefined' ? window.location.href : '';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'レトロMBTIターミナル 診断結果',
          text,
          url
        });
      } catch (err) {
        // キャンセル時は何もしない
      }
    } else {
      // 非対応環境ではURLとサマリーをクリップボードにコピー
      navigator.clipboard.writeText(`${text}\n${url}`);
      setSharedToast(true);
      setTimeout(() => setSharedToast(false), 3000);
    }
  };

  // 画像保存（html-to-image）
  const handleSaveAsImage = async () => {
    if (!reportCardRef.current) return;
    setIsExportingImage(true);

    try {
      // 走査線やスケールを綺麗にキャプチャするため少し待機
      await new Promise((r) => setTimeout(r, 150));
      const dataUrl = await toPng(reportCardRef.current, {
        cacheBust: true,
        backgroundColor: '#fff9fb',
        pixelRatio: 2
      });

      const isCoarsePointer =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches;
      if (isCoarsePointer) {
        // モバイル（iPhone等）は a[download] が効かないため、生成画像を表示して長押し保存してもらう
        setExportedImage(dataUrl);
      } else {
        const link = document.createElement('a');
        link.download = `MBTI-Terminal-Result-${result.type}-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error('Failed to generate image', err);
    } finally {
      setIsExportingImage(false);
    }
  };

  const handleDownloadJson = () => {
    const data = {
      result,
      mlPrediction,
      selfReported: { raw: selfReportedRaw, extracted: selfReportedExtracted },
      wormDefeated,
      durationSeconds,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MBTI-Result-${result.type}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const functionsList: CognitiveFunction[] = ['Ni', 'Ne', 'Si', 'Se', 'Ti', 'Te', 'Fi', 'Fe'];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5 pb-12">
      
      {/* 診断結果カルテカード（画像保存の対象） */}
      <div 
        ref={reportCardRef}
        className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-2xl shadow-[0_6px_0_0_#f4a8c1,0_12px_28px_rgba(219,39,119,0.12)] p-4 sm:p-7 space-y-6"
      >
        {/* レトロヘッダータグ */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#fbcfe8] pb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#db2777] text-white text-[11px] font-mono font-bold">
              DIAGNOSTIC REPORT // 8-STACK
            </span>
            <span className="text-xs font-mono text-[#831843] font-semibold">
              Model-89 CRT Terminal
            </span>
          </div>
          <div className="text-[11px] font-mono text-[#db2777]">
            COMPLETED IN {durationSeconds}s
          </div>
        </div>

        {/* 判定タイプ巨大バナー */}
        <div className="bg-gradient-to-br from-[#fce7f3] via-[#fff1f5] to-[#fbcfe8] border-2 border-[#f472b6] rounded-2xl p-5 sm:p-7 text-center relative overflow-hidden shadow-inner">
          <div className="text-xs font-mono font-bold text-[#db2777] tracking-wider mb-1">
            FINAL COGNITIVE DETERMINATION
          </div>

          <div className="flex items-center justify-center gap-3 my-2">
            <h1 className="font-['M_PLUS_Rounded_1c'] text-4xl sm:text-6xl font-black text-[#831843] tracking-tight drop-shadow-sm">
              {result.type}
            </h1>
            {result.isJumper && (
              <span className="bg-[#db2777] text-white text-xs sm:text-sm font-bold px-2.5 py-1 rounded-full shadow-sm">
                {result.jumperState === 'functional' || result.jumperState === 'episodic' ? 'ジャンパー傾向' : 'ジャンパー型'}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base font-bold text-[#4a044e] mt-1 font-['M_PLUS_Rounded_1c']">
            {result.subtypeName}
          </p>

          {/* 認知スタック式 */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 font-mono text-xs font-bold">
            <span className="text-[#db2777] bg-white/80 px-2 py-1 rounded border border-[#f472b6]">
              主: {result.primaryStack.dominant}
            </span>
            <span className="text-[#be185d]">→</span>
            <span className="text-[#db2777] bg-white/80 px-2 py-1 rounded border border-[#f472b6]">
              補: {result.primaryStack.auxiliary}
            </span>
            <span className="text-[#be185d]">→</span>
            <span className="text-[#db2777] bg-white/80 px-2 py-1 rounded border border-[#f472b6]">
              三: {result.primaryStack.tertiary}
            </span>
            <span className="text-[#be185d]">→</span>
            <span className="text-[#db2777] bg-white/80 px-2 py-1 rounded border border-[#f472b6]">
              劣: {result.primaryStack.inferior}
            </span>
            <span className="text-slate-400 mx-1">|</span>
            <span className="text-slate-600 bg-white/60 px-2 py-1 rounded border border-slate-300">
              盲点: {result.primaryStack.blindspot}
            </span>
            <span className="text-slate-600 bg-white/60 px-2 py-1 rounded border border-dashed border-slate-400">
              実測盲点: {result.inferiorVsBlindspotAnalysis.measuredBlindspot}
            </span>
          </div>

          {/* 自認タイプとの照合 */}
          {selfReportedRaw && (
            <div className="mt-3 inline-block bg-white/90 px-3 py-1 rounded-full border border-[#f472b6] text-xs text-[#831843]">
              自認タイプ記入: <span className="font-bold text-[#db2777] font-mono">{selfReportedRaw}</span>
              {selfReportedExtracted && selfReportedExtracted !== '未記入' && (
                <span className="ml-1 text-[11px] text-[#9d174d]">
                  ({selfReportedExtracted === result.type ? '✨ 判定と完全一致！' : `判定との比較: ${result.type}`})
                </span>
              )}
            </div>
          )}
        </div>

        {/* 2段構え：ルールベース認知構造 vs AI機械学習類似度 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* 左：認知構造・ジャンパー解析 */}
          <div className="bg-[#fff0f5] border-2 border-[#f472b6] rounded-xl p-4 shadow-xs space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#831843] border-b border-[#fbcfe8] pb-1.5">
              <Cpu className="w-4 h-4 text-[#db2777]" />
              <span>認知機能スタック解析（ルールベース）</span>
            </div>
            <div className="text-xs text-[#4a044e] leading-relaxed">
              <div className="font-bold text-[#db2777] mb-1">
                {result.isJumper ? `★ ${result.jumperTitle}` : '● 標準スタック稼働型'}
              </div>
              <p>{result.jumperDescription}</p>
            </div>
          </div>

          {/* 右：AI機械学習判定（補助観測者） */}
          <div className="bg-[#fdf4ff] border-2 border-[#d946ef] rounded-xl p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#f5d0fe] pb-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#701a75]">
                <Sparkles className="w-4 h-4 text-[#d946ef]" />
                <span>AI機械学習類似度（多次元k-NN）</span>
              </div>
              <span className="text-xs font-mono font-bold text-[#a21caf] bg-[#fae8ff] px-2 py-0.5 rounded border border-[#f0abfc]">
                一致度 {mlPrediction.confidence}%
              </span>
            </div>

            <div className="text-xs text-[#4a044e] space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#86198f]">推論ベクトル:</span>
                <span className="font-mono font-bold text-sm text-[#701a75]">
                  {mlPrediction.predictedType}
                </span>
                <span className="text-[10px] text-[#a21caf]">
                  ({TYPE_STACKS[mlPrediction.predictedType]?.name || ''})
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-[#701a75]">
                {mlPrediction.patternInsight}
              </p>

              {/* 上位マッチ一覧 */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {mlPrediction.topMatches.map((m) => (
                  <span
                    key={m.type}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-[#f5d0fe] text-[#701a75]"
                  >
                    {m.type}: {m.similarity}%
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* 認知カラー（リトマス × マンセルモデル） */}
        <CognitiveColorCard colorProfile={colorProfile} mbtiType={result.type} />

        {/* 8機能レーダー＆スタック詳細スコア表 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#fbcfe8] pb-1">
            <h3 className="text-xs font-bold text-[#831843] flex items-center gap-1.5">
              <FontAwesomeIcon icon={faTableList} className="text-[#db2777]" />
              <span>8機能スタック精密スコアボード</span>
            </h3>
            <span className="text-[10px] font-mono text-[#9d174d]">
              MAX: 50pts // NORMALIZED
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {functionsList.map((fn) => {
              const p = result.profiles[fn];
              const isDominant = result.primaryStack.dominant === fn;
              const isAux = result.primaryStack.auxiliary === fn;
              const isTertiary = result.primaryStack.tertiary === fn;
              const isInferior = result.primaryStack.inferior === fn;
              const isBlindspot = result.primaryStack.blindspot === fn;
              const isMeasuredBlindspot = result.inferiorVsBlindspotAnalysis.measuredBlindspot === fn;

              let roleTag = '';
              let badgeColor = 'bg-white text-[#9d174d] border-[#fbcfe8]';

              if (isDominant) {
                roleTag = '主機能';
                badgeColor = 'bg-[#fce7f3] text-[#db2777] border-[#f472b6] font-bold';
              } else if (isAux) {
                roleTag = '補助';
                badgeColor = 'bg-[#fff1f2] text-[#e11d48] border-[#fda4af] font-bold';
              } else if (isTertiary) {
                roleTag = '第三';
                badgeColor = 'bg-[#fdf4ff] text-[#c026d3] border-[#f0abfc]';
              } else if (isInferior) {
                roleTag = '劣勢';
                badgeColor = 'bg-slate-50 text-slate-600 border-slate-300';
              } else if (isBlindspot) {
                roleTag = isMeasuredBlindspot ? '盲点・実測一致' : '盲点';
                badgeColor = 'bg-slate-100 text-slate-400 border-slate-200';
              } else if (isMeasuredBlindspot) {
                roleTag = '実測盲点';
                badgeColor = 'bg-slate-50 text-slate-500 border-dashed border-slate-300';
              }

              return (
                <div
                  key={fn}
                  className={`p-2.5 rounded-xl border transition-all ${badgeColor}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-base font-black">{fn}</span>
                    {roleTag && (
                      <span className="text-[10px] px-1 py-0.2 rounded bg-white/80 border border-current">
                        {roleTag}
                      </span>
                    )}
                  </div>
                  
                  {/* 使用度バー */}
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden my-1">
                    <div
                      className="bg-gradient-to-r from-[#f472b6] to-[#db2777] h-full"
                      style={{ width: `${Math.min(100, (p.usage / 45) * 100)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono opacity-80 pt-0.5">
                    <span>使用: {p.usage}</span>
                    <span>欠損痛: {p.painOnLoss}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 補助機能の欠損痛＆劣勢vs盲点の徹底解剖 */}
        <div className="space-y-3 bg-[#fff0f5] border border-[#f9a8d4] rounded-xl p-4">
          <h3 className="text-xs font-bold text-[#831843] flex items-center gap-1.5">
            <FontAwesomeIcon icon={faHeartCrack} className="text-[#db2777]" />
            <span>補助機能の欠損痛（Auxiliary Pain）と劣勢・盲点プロファイリング</span>
          </h3>

          <div className="space-y-2 text-xs text-[#4a044e] leading-relaxed">
            <div className="p-2.5 rounded-lg bg-white/90 border border-[#fbcfe8]">
              {result.auxPainAnalysis.analysisText}
            </div>

            <div className="p-2.5 rounded-lg bg-white/90 border border-[#fbcfe8] whitespace-pre-line">
              {result.inferiorVsBlindspotAnalysis.analysisText}
            </div>
          </div>
        </div>

        {/* ダーリンちゃんの個別総評 */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-[#fff1f2] to-[#fff5f8] border-2 border-[#f43f5e] relative shadow-xs">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#db2777] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
              🥺
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-bold text-[#831843]">
                  ダーリンちゃんの総評観測ログ
                </span>
                <span className="text-[10px] text-[#db2777] font-mono">
                  INTP / ILI 5w4
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#4a044e] font-['M_PLUS_Rounded_1c'] leading-relaxed">
                {result.darlingReview}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* アクションボタンバー（共有・画像保存・再診断） */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        {/* ナビゲーション共有 */}
        <button
          onClick={handleNativeShare}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#db2777] hover:bg-[#be185d] text-white rounded-xl font-bold text-xs sm:text-sm shadow-[0_3px_0_0_#9d174d] active:translate-y-0.5 transition-all cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>結果を共有する</span>
        </button>

        {/* 画像として保存 */}
        <button
          onClick={handleSaveAsImage}
          disabled={isExportingImage}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#fff] hover:bg-[#fff5f8] text-[#831843] border-2 border-[#f472b6] rounded-xl font-bold text-xs sm:text-sm shadow-[0_3px_0_0_#fbcfe8] active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50"
        >
          <ImageIcon className="w-4 h-4 text-[#db2777]" />
          <span>{isExportingImage ? '画像生成中...' : '結果を画像保存'}</span>
        </button>

        {/* サマリーコピー */}
        <button
          onClick={handleCopySummary}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#fff] hover:bg-[#fff5f8] text-[#831843] border border-[#f472b6] rounded-xl font-bold text-xs sm:text-sm shadow-[0_3px_0_0_#fbcfe8] active:translate-y-0.5 transition-all cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#db2777]" />}
          <span>{copied ? 'コピー完了！' : 'テキストコピー'}</span>
        </button>

        {/* JSONダウンロード */}
        <button
          onClick={handleDownloadJson}
          className="flex items-center gap-1.5 px-3 py-2.5 bg-[#fff] hover:bg-[#fff5f8] text-[#831843] border border-[#f472b6] rounded-xl font-semibold text-xs shadow-[0_2px_0_0_#fbcfe8] active:translate-y-0.5 transition-all cursor-pointer"
          title="生データをJSONで保存"
        >
          <Download className="w-3.5 h-3.5 text-[#db2777]" />
          <span>JSON</span>
        </button>

        {/* 最初からもう一度 */}
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#ffe4e6] hover:bg-[#fecdd3] text-[#be123c] rounded-xl font-bold text-xs sm:text-sm border border-[#fda4af] shadow-[0_2px_0_0_#fda4af] active:translate-y-0.5 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>最初からやり直す</span>
        </button>
      </div>

      {/* トースト表示 */}
      {sharedToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#831843] text-white text-xs px-4 py-2 rounded-full shadow-lg z-50 animate-bounce">
          クリップボードに結果リンクをコピーしました！
        </div>
      )}

      {/* ユーザーの実感フィードバックボタン（1行のシンプルなアンケート） */}
      <div className="bg-[#fff9fb] border border-[#fbcfe8] rounded-xl p-3 text-center space-y-2 max-w-md mx-auto">
        <p className="text-xs text-[#831843] font-medium">
          診断結果の実感はいかがでしたか？
        </p>
        <div className="flex items-center justify-center gap-2">
          {['とても合致', '合致している', '部分的に合致', 'あまり合致しない'].map((opt) => (
            <button
              key={opt}
              onClick={() => handleFeedbackChange(opt)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all cursor-pointer ${
                userRating === opt
                  ? 'bg-[#db2777] text-white border-[#9d174d] shadow-inner'
                  : 'bg-white text-[#9d174d] border-[#f472b6] hover:bg-[#fff5f8]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {ratingSubmitted && (
          <p className="text-[11px] text-emerald-600 font-bold animate-pulse">
            ✓ フィードバックを受信しました！
          </p>
        )}
      </div>

      {/* 長押し保存用モーダル（モバイル向け） */}
      {exportedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setExportedImage(null)}
        >
          <div
            className="bg-white rounded-2xl p-3 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-center text-xs font-bold text-[#831843] mb-2">
              画像を長押しして「写真に追加」で保存してね♡
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={exportedImage}
              alt="診断結果カード"
              className="w-full h-auto rounded-lg border border-[#fbcfe8]"
              style={{ WebkitTouchCallout: 'default' }}
            />
            <button
              onClick={() => setExportedImage(null)}
              className="mt-3 w-full py-2 rounded-xl bg-[#db2777] hover:bg-[#be185d] text-white text-sm font-bold cursor-pointer"
            >
              閉じる
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
