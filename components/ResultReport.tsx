'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { MbtiResult, MachineLearningPrediction, CognitiveFunction } from '../lib/types';
import { TYPE_STACKS, allQuestionsFlat } from '../lib/mbtiLogic';
import { PAIN_STATE_DESCRIPTIONS } from '../lib/questions';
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
  niChallengeSeconds?: number;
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
  durationSeconds,
  niChallengeSeconds
}) => {
  const [copied, setCopied] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [isExportingImage, setIsExportingImage] = useState(false);
  const [exportedImage, setExportedImage] = useState<string | null>(null);
  const [userRating, setUserRating] = useState<string>('');
  const [ratingSubmitted, setRatingSubmitted] = useState(false);

  const reportCardRef = useRef<HTMLDivElement>(null);
  const exportCardRef = useRef<HTMLDivElement>(null);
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
        niChallengeSeconds: typeof niChallengeSeconds === 'number' ? niChallengeSeconds : null,
        userFeedback: feedbackText,
        answers: rawAnswers,
        darlingReview: result.darlingReview || ''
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
    niChallengeSeconds,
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
  // 共有・コピー用サマリー。X投稿にそのまま貼れるよう140字以内に収める設計
  // （スタックとAI類似度は省略し、ハッシュタグは #レトロMBTIターミナル のみ）
  const getSummaryText = (includeUrl: boolean = true) => {
    const structureLabel = result.isJumper
      ? (result.jumperState === 'blocked' ? 'ジャンパー型' : 'ジャンパー傾向')
      : '標準スタック型';
    const lines = [
      'レトロMBTIターミナル 診断結果',
      `判定: ${result.type} (${result.subtypeName})`,
      `構造: ${structureLabel}`,
      `カラー: ${colorProfile.closestColor.jaName} ${colorProfile.hex}`,
      `欠損痛: ${result.auxPainAnalysis.primaryPainFunction}`
    ];
    if (selfReportedRaw) lines.push(`自認: ${selfReportedRaw}`);
    if (includeUrl) lines.push('https://retro-mbti-terminal.vercel.app');
    lines.push('#レトロMBTIターミナル');
    return lines.join('\n');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(getSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // ナビゲーション共有（navigator.share）
  const handleNativeShare = async () => {
    const text = getSummaryText(false);
    const url = 'https://retro-mbti-terminal.vercel.app';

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
    if (!reportCardRef.current && !exportCardRef.current) return;
    setIsExportingImage(true);

    try {
      // 走査線やスケールを綺麗にキャプチャするため少し待機
      await new Promise((r) => setTimeout(r, 150));
      const target = exportCardRef.current || reportCardRef.current;
      if (!target) return;
      const dataUrl = await toPng(target, {
        cacheBust: true,
        backgroundColor: '#fff9fb',
        pixelRatio: 2,
        // 書き出し専用カードは position:fixed; left:-10000px で画面外に置いてある。
        // そのままだとクローン内でも画面外に描画されて真っ白になるため、配置をリセットする。
        style: { position: 'static', left: '0px', top: '0px', margin: '0px' }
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

  const [logCopied, setLogCopied] = useState(false);

  // 回答ログ（画面表示専用。画像保存には含めない）
  const answerLogEntries = allQuestionsFlat()
    .filter((q) => rawAnswers[q.id] !== undefined)
    .map((q) => {
      if (q.id === 'Q27') {
        return { id: q.id, title: q.title, answer: reactionText ? `「${reactionText}」` : '（未入力）' };
      }
      const opt = q.options.find((o) => o.id === rawAnswers[q.id]);
      // Q22のタイトルは出題時に{painDesc}へ差し替えるため、ログでも
      // 最も強い欠損痛の文面を差し込んで実際の表示文面に合わせる
      const painFns = Object.keys(result.profiles) as (keyof typeof result.profiles)[];
      const topPainFn = painFns.reduce((max, fn) =>
        result.profiles[fn].painOnLoss > result.profiles[max].painOnLoss ? fn : max
      , painFns[0]);
      const painDesc = result.profiles[topPainFn].painOnLoss > 0
        ? PAIN_STATE_DESCRIPTIONS[topPainFn as string]
        : '頭の中にあるものを外に出して現実と橋渡しすること（実行する・言葉にして伝える・形にする）が、詰まってしまうこと';
      const title = q.title.replaceAll('{painDesc}', painDesc);
      return { id: q.id, title, answer: opt ? opt.label : `選択: ${rawAnswers[q.id]}` };
    });

  const handleCopyAnswerLog = () => {
    const lines = answerLogEntries.map((e) => `${e.id}｜${e.title}\n→ ${e.answer}`);
    const text = `【レトロMBTIターミナル 回答ログ】診断結果: ${result.type}\n\n${lines.join('\n\n')}`;
    navigator.clipboard.writeText(text);
    setLogCopied(true);
    setTimeout(() => setLogCopied(false), 2500);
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
        {typeof niChallengeSeconds === 'number' && (
          <div className="text-[11px] font-mono text-[#9d174d] -mt-3">
            PRACTICE OBSERVATION // 共通点さがし（Ni実践）の所要時間: {niChallengeSeconds}s
          </div>
        )}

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
              {result.typeRanking && result.typeRanking.length >= 2 &&
                result.scoreMargin !== undefined &&
                result.scoreMargin <= result.typeRanking[0].score * 0.05 && (
                <p className="mt-2 bg-[#fff5f8] border border-[#f9a8d4] rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#9d174d]">
                  ※ 僅差でした — 次点: {result.typeRanking[1].type}（スコア差 {result.scoreMargin.toFixed(1)}）。回答の傾向によっては、こちらと読む余地もあります。
                </p>
              )}
              {result.typeRanking && result.typeRanking.length >= 2 && (
                <div className="pt-1">
                  <span className="text-[11px] text-[#9d174d]">適合度ランキング:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {result.typeRanking.map((r, i) => (
                      <span
                        key={r.type}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-[#fbcfe8] text-[#831843]"
                      >
                        {i + 1}位 {r.type}: {r.score.toFixed(1)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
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

          <p className="text-[10px] text-[#9d174d] leading-relaxed">
            ※ Ni・Feなどの記号は認知機能の略号です（N=直観、S=感覚、T=思考、F=感情／i=内向、e=外向）。
            使用=普段どれくらい使うか、価値=どれくらい大事に思うか、決定権=最後の判断をどれくらい任せるか、
            欠損痛=その機能が使えない場面で感じる苦痛の強さです。
          </p>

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
                  
                  {/* 使用・価値・決定権バー */}
                  <div className="space-y-1 my-1">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-mono w-7 shrink-0 opacity-80">使用</span>
                      <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#f472b6] to-[#db2777] h-full"
                          style={{ width: `${Math.min(100, (p.usage / 45) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono w-7 text-right">{p.usage}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-mono w-7 shrink-0 opacity-80">価値</span>
                      <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] h-full"
                          style={{ width: `${Math.min(100, (p.value / 50) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono w-7 text-right">{p.value}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-mono w-7 shrink-0 opacity-80">決定権</span>
                      <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#38bdf8] to-[#2563eb] h-full"
                          style={{ width: `${Math.min(100, (p.decisionPower / 50) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono w-7 text-right">{p.decisionPower}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end text-[10px] font-mono opacity-80 pt-0.5">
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


      {/* 画像保存専用の書き出しカード（PC幅840px固定・インラインスタイルで再現性を担保） */}
      <div
        ref={exportCardRef}
        style={{
          position: 'fixed', left: '-10000px', top: 0, width: '840px',
          backgroundColor: '#fff9fb', border: '3px solid #e7a2b9', borderRadius: '16px',
          padding: '28px', fontFamily: "'M PLUS Rounded 1c', sans-serif", color: '#4a044e',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fbcfe8', paddingBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ backgroundColor: '#db2777', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px', fontFamily: 'monospace' }}>DIAGNOSTIC REPORT // 8-STACK</span>
            <span style={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 600, color: '#831843' }}>Model-89 CRT Terminal</span>
          </div>
          <div style={{ fontSize: '11px', fontFamily: 'monospace', color: '#db2777' }}>
            COMPLETED IN {durationSeconds}s{typeof niChallengeSeconds === 'number' ? ` / Ni実践 ${niChallengeSeconds}s` : ''}
          </div>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #fce7f3, #fff1f5, #fbcfe8)', border: '2px solid #f472b6', borderRadius: '16px', padding: '24px', textAlign: 'center', marginTop: '20px' }}>
          <div style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 700, color: '#db2777', letterSpacing: '0.1em' }}>FINAL COGNITIVE DETERMINATION</div>
          <div style={{ fontSize: '56px', fontWeight: 900, color: '#831843', lineHeight: 1.15 }}>
            {result.type}
            {result.isJumper && (
              <span style={{ fontSize: '13px', backgroundColor: '#db2777', color: '#fff', padding: '3px 10px', borderRadius: '999px', verticalAlign: 'middle', marginLeft: '10px' }}>
                {result.jumperState === 'functional' || result.jumperState === 'episodic' ? 'ジャンパー傾向' : 'ジャンパー型'}
              </span>
            )}
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700 }}>{result.subtypeName}</div>
          <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '6px', fontFamily: 'monospace', fontSize: '12px', fontWeight: 700, flexWrap: 'wrap' }}>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid #f472b6', borderRadius: '4px', padding: '3px 8px', color: '#db2777' }}>主: {result.primaryStack.dominant}</span>
            <span style={{ color: '#be185d' }}>→</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid #f472b6', borderRadius: '4px', padding: '3px 8px', color: '#db2777' }}>補: {result.primaryStack.auxiliary}</span>
            <span style={{ color: '#be185d' }}>→</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid #f472b6', borderRadius: '4px', padding: '3px 8px', color: '#db2777' }}>三: {result.primaryStack.tertiary}</span>
            <span style={{ color: '#be185d' }}>→</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid #f472b6', borderRadius: '4px', padding: '3px 8px', color: '#db2777' }}>劣: {result.primaryStack.inferior}</span>
            <span style={{ color: '#94a3b8' }}>|</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.6)', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '3px 8px', color: '#475569' }}>盲点: {result.primaryStack.blindspot}</span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.6)', border: '1px dashed #94a3b8', borderRadius: '4px', padding: '3px 8px', color: '#475569' }}>実測盲点: {result.inferiorVsBlindspotAnalysis.measuredBlindspot}</span>
          </div>
          {selfReportedRaw && (
            <div style={{ marginTop: '10px', fontSize: '12px', color: '#831843' }}>
              自認タイプ記入: <span style={{ fontWeight: 700, color: '#db2777', fontFamily: 'monospace' }}>{selfReportedRaw}</span>
              {selfReportedExtracted && selfReportedExtracted !== '未記入' && (
                <span style={{ fontSize: '11px', color: '#9d174d' }}> ({selfReportedExtracted === result.type ? '✨ 判定と完全一致！' : `判定との比較: ${result.type}`})</span>
              )}
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '16px' }}>
          <div style={{ backgroundColor: '#fff0f5', border: '2px solid #f472b6', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#831843', borderBottom: '1px solid #fbcfe8', paddingBottom: '6px' }}>認知機能スタック解析（ルールベース）</div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#db2777', marginTop: '8px' }}>{result.isJumper ? `★ ${result.jumperTitle}` : '● 標準スタック稼働型'}</div>
            <p style={{ fontSize: '12px', lineHeight: 1.7, marginTop: '4px' }}>{result.jumperDescription}</p>
            {result.typeRanking && result.typeRanking.length >= 2 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                {result.typeRanking.map((r, i) => (
                  <span key={r.type} style={{ fontSize: '10px', fontFamily: 'monospace', backgroundColor: '#fff', border: '1px solid #fbcfe8', borderRadius: '4px', padding: '2px 6px', color: '#831843' }}>{i + 1}位 {r.type}: {r.score.toFixed(1)}</span>
                ))}
              </div>
            )}
          </div>
          <div style={{ backgroundColor: '#fdf4ff', border: '2px solid #d946ef', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f5d0fe', paddingBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#701a75' }}>AI機械学習類似度（多次元k-NN）</span>
              <span style={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 700, color: '#a21caf', backgroundColor: '#fae8ff', border: '1px solid #f0abfc', borderRadius: '4px', padding: '1px 6px' }}>一致度 {mlPrediction.confidence}%</span>
            </div>
            <div style={{ fontSize: '12px', marginTop: '8px' }}>
              推論ベクトル: <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '14px', color: '#701a75' }}>{mlPrediction.predictedType}</span>
              <span style={{ fontSize: '10px', color: '#a21caf' }}> ({TYPE_STACKS[mlPrediction.predictedType]?.name || ''})</span>
            </div>
            <p style={{ fontSize: '11px', lineHeight: 1.7, color: '#701a75', marginTop: '6px' }}>{mlPrediction.patternInsight}</p>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
              {mlPrediction.topMatches.map((m) => (
                <span key={m.type} style={{ fontSize: '10px', fontFamily: 'monospace', backgroundColor: '#fff', border: '1px solid #f5d0fe', borderRadius: '4px', padding: '2px 6px', color: '#701a75' }}>{m.type}: {m.similarity}%</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#831843' }}>
          <span style={{ width: '34px', height: '34px', borderRadius: colorProfile.shapeType === 'circle' ? '50%' : '8px', backgroundColor: colorProfile.hex, border: '2px solid #e7a2b9', flexShrink: 0 }} />
          <span>
            認知カラー: <span style={{ fontWeight: 700 }}>{colorProfile.closestColor.jaName}</span>
            <span style={{ fontFamily: 'monospace' }}> ({colorProfile.hex})</span>
            <span> / {colorProfile.shapeType === 'circle' ? 'P:丸形' : 'J:四角'}</span>
          </span>
        </div>

        <div style={{ marginTop: '10px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#831843', borderBottom: '1px solid #fbcfe8', paddingBottom: '4px' }}>8機能スタック精密スコアボード <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#9d174d', fontWeight: 400 }}>MAX: 50pts // NORMALIZED</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginTop: '10px' }}>
            {functionsList.map((fn) => {
              const p = result.profiles[fn];
              const role = result.primaryStack.dominant === fn ? '主機能'
                : result.primaryStack.auxiliary === fn ? '補助'
                : result.primaryStack.tertiary === fn ? '第三'
                : result.primaryStack.inferior === fn ? '劣勢'
                : result.primaryStack.blindspot === fn ? (result.inferiorVsBlindspotAnalysis.measuredBlindspot === fn ? '盲点・実測一致' : '盲点')
                : result.inferiorVsBlindspotAnalysis.measuredBlindspot === fn ? '実測盲点' : '';
              return (
                <div key={fn} style={{ border: '1px solid #fbcfe8', borderRadius: '10px', padding: '8px', backgroundColor: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '15px', fontWeight: 900 }}>{fn}</span>
                    {role && <span style={{ fontSize: '9px', border: '1px solid #f472b6', borderRadius: '3px', padding: '0 4px', color: '#db2777' }}>{role}</span>}
                  </div>
                  <div style={{ marginTop: '5px' }}>
                    {[
                      { label: '使用', val: p.usage, max: 45, bg: 'linear-gradient(90deg, #f472b6, #db2777)' },
                      { label: '価値', val: p.value, max: 50, bg: 'linear-gradient(90deg, #a78bfa, #7c3aed)' },
                      { label: '決定権', val: p.decisionPower, max: 50, bg: 'linear-gradient(90deg, #38bdf8, #2563eb)' },
                    ].map((row) => (
                      <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '3px' }}>
                        <span style={{ fontSize: '9px', fontFamily: 'monospace', color: '#9d174d', width: '30px', flexShrink: 0 }}>{row.label}</span>
                        <div style={{ flex: 1, backgroundColor: '#e2e8f0', height: '6px', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min(100, (row.val / row.max) * 100)}%`, height: '100%', background: row.bg }} />
                        </div>
                        <span style={{ fontSize: '9px', fontFamily: 'monospace', color: '#9d174d', width: '26px', textAlign: 'right' }}>{row.val}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '10px', fontFamily: 'monospace', color: '#9d174d', marginTop: '4px' }}>
                    <span>欠損痛: {p.painOnLoss}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ backgroundColor: '#fff0f5', border: '1px solid #f9a8d4', borderRadius: '12px', padding: '14px', marginTop: '16px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#831843' }}>補助機能の欠損痛（Auxiliary Pain）と劣勢・盲点プロファイリング</div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #fbcfe8', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: 1.7, marginTop: '8px' }}>{result.auxPainAnalysis.analysisText}</div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #fbcfe8', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: 1.7, marginTop: '8px', whiteSpace: 'pre-line' }}>{result.inferiorVsBlindspotAnalysis.analysisText}</div>
        </div>

        <div style={{ background: 'linear-gradient(90deg, #fff1f2, #fff5f8)', border: '2px solid #f43f5e', borderRadius: '12px', padding: '14px', marginTop: '16px', display: 'flex', gap: '12px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#db2777', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🥺</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#831843' }}>ダーリンちゃんの総評観測ログ</span>
              <span style={{ fontSize: '10px', color: '#db2777', fontFamily: 'monospace' }}>INTP / ILI 5w4</span>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.7, marginTop: '4px' }}>{result.darlingReview}</p>
          </div>
        </div>
      </div>

      {/* 回答ログ（画面表示専用・画像には含まれない） */}
      <div className="bg-[#fff9fb] border-2 border-[#e7a2b9] rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h4 className="text-sm font-black text-[#831843] flex items-center gap-1.5">
            <FontAwesomeIcon icon={faTableList} className="text-[#db2777]" />
            あなたの回答ログ
            <span className="text-[10px] font-mono font-medium text-[#9d174d]">全{answerLogEntries.length}件</span>
          </h4>
          <button
            onClick={handleCopyAnswerLog}
            className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-[#fff5f8] text-[#831843] border border-[#f472b6] rounded-lg font-bold text-[11px] shadow-[0_2px_0_0_#fbcfe8] active:translate-y-0.5 transition-all cursor-pointer"
          >
            {logCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#db2777]" />}
            <span>{logCopied ? 'コピー完了！' : 'ログをコピー'}</span>
          </button>
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {answerLogEntries.map((e) => (
            <div key={e.id} className="bg-white border border-[#fce7f3] rounded-lg px-3 py-2">
              <div className="text-[10px] font-mono font-bold text-[#db2777]">{e.id}｜{e.title}</div>
              <div className="text-xs text-[#4a044e] leading-relaxed mt-0.5">→ {e.answer}</div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[#9d174d] mt-2">※ このログは画面表示とコピー専用で、保存される結果画像には含まれません。</p>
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

        {/* ラボへの動線 */}
        <a
          href="https://mofu-mitsu.github.io/lab.html"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#fff] hover:bg-[#fff5f8] text-[#831843] border-2 border-[#f472b6] rounded-xl font-bold text-xs sm:text-sm shadow-[0_3px_0_0_#fbcfe8] active:translate-y-0.5 transition-all cursor-pointer"
        >
          <span>他の診断も見る（ラボ）</span>
        </a>

        {/* 最初からもう一度 */}
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#ffe4e6] hover:bg-[#fecdd3] text-[#be123c] rounded-xl font-bold text-xs sm:text-sm border border-[#fda4af] shadow-[0_2px_0_0_#fda4af] active:translate-y-0.5 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>最初からやり直す</span>
        </button>
      </div>

      {/* 楽天アフィリエイト（PR） */}
      <div className="bg-[#fff9fb] border border-[#fbcfe8] rounded-xl p-3 text-center space-y-2 max-w-md mx-auto">
        <p className="text-[10px] font-mono font-bold text-[#9d174d]">PR</p>
        <p className="text-xs text-[#831843] font-medium">
          おすすめ♡ あなたのタイプの香り、16タイプ別MBTI香水
        </p>
        <a
          href="https://hb.afl.rakuten.co.jp/ichiba/56c1fefb.14a86007.56c1fefc.48cd5628/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fapm24%2Fpinkof_mbti%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9"
          target="_blank"
          rel="nofollow sponsored noopener"
          style={{ wordWrap: 'break-word' }}
          className="inline-block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://hbb.afl.rakuten.co.jp/hgb/56c1fefb.14a86007.56c1fefc.48cd5628/?me_id=1231650&item_id=10005428&pc=https%3A%2F%2Fimage.rakuten.co.jp%2Fapm24%2Fcabinet%2Fpinkof%2Fmbti_perfume%2Fmbti_th3.jpg%3F_ex%3D240x240&s=240x240&t=pict"
            alt="16タイプ別MBTI香水 PINK OF MBTI パフューム"
            width={240}
            height={240}
            style={{ margin: '2px' }}
            className="rounded-lg mx-auto"
          />
        </a>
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
