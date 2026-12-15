'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QUESTIONS } from '../lib/questions';
import {
  calculateFunctionProfiles,
  evaluateMbtiResult,
  getAxisConflictQuestion,
  parseSelfReportedType
} from '../lib/mbtiLogic';
import { predictWithMachineLearning } from '../lib/mlModel';
import { MbtiResult, MachineLearningPrediction, Question } from '../lib/types';
import { setSoundMuted, playRetroBeep } from '../lib/soundEffects';

import { RetroHeader } from '../components/RetroHeader';
import { DarlingChan } from '../components/DarlingChan';
import { LsiWorm } from '../components/LsiWorm';
import { SelfReportInput } from '../components/SelfReportInput';
import { QuizTerminal } from '../components/QuizTerminal';
import { SeCodingChallenge } from '../components/SeCodingChallenge';
import { NiConvergenceChallenge } from '../components/NiConvergenceChallenge';
import { ResultReport } from '../components/ResultReport';
import { LoadingScreen } from '../components/LoadingScreen';
import { ReactionChallenge } from '../components/ReactionChallenge';

import { Play, Layers } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faBrain, faAtom } from '@fortawesome/free-solid-svg-icons';


// 回答に応じて分岐（深掘り）設問を差し込んだ実際の出題フロー
function buildFlow(answers: Record<string, string>): Question[] {
  const out: Question[] = [];
  QUESTIONS.forEach((q) => {
    out.push(q);
    const a = answers[q.id];
    if (a && q.followUps && q.followUps[a]) {
      out.push(q.followUps[a]!);
    }
  });
  // Q22（現在の状態）は、欠損痛の候補が出そろった後＝ダーリンちゃん質問（Q27）の直前へ移動
  const q22Idx = out.findIndex((q) => q.id === 'Q22');
  const q27Idx = out.findIndex((q) => q.id === 'Q27');
  if (q22Idx >= 0 && q27Idx >= 0 && q22Idx < q27Idx) {
    const [q22] = out.splice(q22Idx, 1);
    out.splice(out.findIndex((q) => q.id === 'Q27'), 0, q22);
  }
  // E/I拮抗の追加質問（Q29系）: Q27以外の全問に回答済みで、判定上位2タイプが
  // 主・補助の入れ替わりペアで僅差の時だけ、Q27の直前に1問差し込む
  const nonQ27 = out.filter((q) => q.id !== 'Q27');
  if (nonQ27.every((q) => answers[q.id])) {
    const conflictQ = getAxisConflictQuestion(answers);
    if (conflictQ && !out.some((q) => q.id === conflictQ.id)) {
      const q27Pos = out.findIndex((q) => q.id === 'Q27');
      if (q27Pos >= 0) out.splice(q27Pos, 0, conflictQ);
      else out.push(conflictQ);
    }
  }
  return out;
}

// Q22で提示する「封じられた様子」の描写（Q04と同じ平易な文面。機能名は出さない）
const PAIN_STATE_DESCRIPTIONS: Record<string, string> = {
  Ni: 'バラバラな情報の奥にあるパターンや意味は感じ取れるのに、それをひとつの見通しとして掴み切れず、暗闇で足踏みしてしまうこと',
  Ne: '未知のものへの好奇心やアイデアは次々に湧くのに、現実の選択肢が閉ざされていて、広げていけないこと',
  Si: '慣れた手順や蓄えた経験はあるのに、安心できる日常の基盤が崩れて、保てなくなってしまうこと',
  Se: '見て・触れて・味わう感覚はあるのに、今この瞬間の現実を体験として味わい切れないこと',
  Ti: '理由や仕組みを考える力はあるのに、「そういう決まりだから」と、理解する機会そのものを封じられてしまうこと',
  Te: '計画や段取りは頭の中でできているのに、現実の方が散らかったままで、なかなか形にしていけないこと',
  Fi: '好き嫌いの感覚は確かにあるのに、自分の本心が何なのかだけが掴めなくなってしまうこと',
  Fe: '人の気持ちや場の空気は読めるのに、周囲と心を通わせることができず、和の輪から外れてしまうこと',
};

export default function Home() {
  const [phase, setPhase] = useState<'welcome' | 'quiz' | 'result'>('welcome');
  const [selfReportedRaw, setSelfReportedRaw] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [observationLogs, setObservationLogs] = useState<string[]>([]);
  const [darlingComment, setDarlingComment] = useState<string | undefined>(undefined);
  const [reactionText, setReactionText] = useState<string>('');
  const [wormDefeated, setWormDefeated] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [niSeconds, setNiSeconds] = useState<number | null>(null);
  const [loadingKind, setLoadingKind] = useState<'start' | 'end' | null>(null);
  const questionStartRef = React.useRef<number>(0);

  // 表示中の設問が切り替わった時刻を記録（Q20=Ni実践の所要時間の計測用）
  React.useEffect(() => {
    questionStartRef.current = Date.now();
  }, [currentIndex, phase]);

  // 表示効果
  const [scanlinesEnabled, setScanlinesEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // 診断結果
  const [result, setResult] = useState<MbtiResult | null>(null);
  const [mlPrediction, setMlPrediction] = useState<MachineLearningPrediction | null>(null);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    setSoundMuted(next);
  };

  const handleStart = () => {
    playRetroBeep(660, 'triangle', 0.1);
    setLoadingKind('start');
    setTimeout(() => {
      setStartTime(Date.now());
      setLoadingKind(null);
      setPhase('quiz');
    }, 1000);
    setCurrentIndex(0);
    setAnswers({});
    setObservationLogs([
      'INIT: COGNITIVE SYSTEM INITIALIZED',
      'CALIBRATION: 8-STACK SENSORS ONLINE'
    ]);
    setNiSeconds(null);
    setDarlingComment('さぁ、ダーリン♡ 最初の質問よ。直感で選んでみてね♡');
  };

  const flow = buildFlow(answers);

  // Q22は、その時点までの回答で最も強い欠損痛の機能の「様子」を差し込んで表示する
  const rawQuestion = flow[currentIndex];
  let displayQuestion = rawQuestion;
  if (rawQuestion && rawQuestion.id === 'Q22') {
    const partialProfiles = calculateFunctionProfiles(answers, wormDefeated ? { Te: 3, Se: 3 } : {});
    const fns = Object.keys(partialProfiles) as (keyof typeof partialProfiles)[];
    const topPainFn = fns.reduce((max, fn) =>
      partialProfiles[fn].painOnLoss > partialProfiles[max].painOnLoss ? fn : max
    , fns[0]);
    const painDesc = partialProfiles[topPainFn].painOnLoss > 0
      ? PAIN_STATE_DESCRIPTIONS[topPainFn as string]
      : '頭の中にあるものを外に出して現実と橋渡しすること（実行する・言葉にして伝える・形にする）が、詰まってしまうこと';
    displayQuestion = { ...rawQuestion, title: rawQuestion.title.replaceAll('{painDesc}', painDesc) };
  }

  const handleSelectOption = (
    optionId: string,
    obsLog?: string,
    comment?: string
  ) => {
    const currentQ = flow[currentIndex];
    if (currentQ.id === 'Q20') {
      setNiSeconds(Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000)));
    }
    const newAnswers = { ...answers, [currentQ.id]: optionId };
    setAnswers(newAnswers);
    const newFlow = buildFlow(newAnswers);

    if (obsLog) {
      setObservationLogs((prev) => [...prev.slice(-6), obsLog]);
    }
    if (comment) {
      setDarlingComment(comment);
    }

    // 次の質問へ進むか、診断完了判定
    if (currentIndex + 1 < newFlow.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // 全問回答完了！判定計算を実行
      finishQuiz(newAnswers);
    }
  };

  const handlePrevOption = () => {
    if (currentIndex > 0) {
      playRetroBeep(440, 'square', 0.05);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleWormDefeated = () => {
    setWormDefeated(true);
    setObservationLogs((prev) => [
      ...prev.slice(-6),
      'EVENT: LSI_WORM_DEFEATED -> SLE_BONUS: Te+3 / Se+3 INJECTED'
    ]);
    setDarlingComment('あはは！芋虫潰しちゃったの？！ダーリンったら容赦ないわね♡');
  };

  const finishQuiz = (finalAnswers: Record<string, string>) => {
    const elapsed = Math.round((Date.now() - startTime) / 1000);
    setDurationSeconds(elapsed);

    // 隠しボーナス加味
    const bonus = wormDefeated ? { Te: 3, Se: 3 } : {};
    const profiles = calculateFunctionProfiles(finalAnswers, bonus);
    const mbtiRes = evaluateMbtiResult(profiles, finalAnswers, wormDefeated);
    const mlPred = predictWithMachineLearning(finalAnswers);

    setResult(mbtiRes);
    setMlPrediction(mlPred);
    setLoadingKind('end');
    setTimeout(() => {
      setLoadingKind(null);
      setPhase('result');
    }, 1600);
  };

  const handleRestart = () => {
    playRetroBeep(520, 'triangle', 0.1);
    setPhase('welcome');
    setResult(null);
    setMlPrediction(null);
    setAnswers({});
    setCurrentIndex(0);
    setObservationLogs([]);
    setNiSeconds(null);
    setDarlingComment(undefined);
  };

  return (
    <div className="min-h-screen bg-[#fce7f0] text-[#4a044e] flex flex-col relative overflow-x-hidden selection:bg-[#f472b6] selection:text-white">
      
      {/* CRTスキャンラインオーバーレイ */}
      {scanlinesEnabled && (
        <div className="fixed inset-0 scanlines-overlay z-50 pointer-events-none" />
      )}

      {/* トップヘッダー */}
      <RetroHeader
        scanlinesEnabled={scanlinesEnabled}
        onToggleScanlines={() => setScanlinesEnabled(!scanlinesEnabled)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* パンくずリスト（もふみつ工房 > ラボ > レトロMBTIターミナル） */}
      <nav aria-label="パンくずリスト" className="max-w-5xl w-full mx-auto px-4 pt-3">
        <ol className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-[#9d174d]">
          <li>
            <a href="https://mofu-mitsu.github.io/" className="hover:text-[#db2777] hover:underline font-bold">もふみつ工房</a>
          </li>
          <li aria-hidden="true" className="text-[#f472b6]">›</li>
          <li>
            <a href="https://mofu-mitsu.github.io/lab.html" className="hover:text-[#db2777] hover:underline font-bold">ラボ</a>
          </li>
          <li aria-hidden="true" className="text-[#f472b6]">›</li>
          <li aria-current="page" className="text-[#831843] font-bold">レトロMBTIターミナル</li>
        </ol>
      </nav>

      {/* ローディング画面（開始時・結果表示前） */}
      {loadingKind && <LoadingScreen kind={loadingKind} />}

      {/* メインコンテンツエリア */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 sm:py-6 flex flex-col justify-between">
        
        {/* ========================================================
            【PHASE 1: ウェルカム画面】
            ======================================================== */}
        {phase === 'welcome' && (
          <div className="space-y-6 my-auto">
            
            {/* ヒーローコンソール */}
            <div className="bg-[#fff9fb] border-3 border-[#e7a2b9] rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#f4a8c1,0_16px_32px_rgba(219,39,119,0.12)] text-center relative overflow-hidden">
              
              {/* 背景アクセントグリッド */}
              <div className="absolute inset-0 bg-[radial-gradient(#fbcfe8_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

              <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fce7f3] border border-[#f472b6] text-xs font-mono font-bold text-[#831843] shadow-xs">
                  <FontAwesomeIcon icon={faAtom} className="text-[#db2777]" />
                  <span>RETRO COGNITION TERMINAL // 1989 ARCHIVE</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black text-[#4a044e] font-['M_PLUS_Rounded_1c'] tracking-tight leading-tight">
                  8機能スタック＆ジャンパー型<br />
                  <span className="text-[#db2777]">レトロMBTIターミナル</span>
                </h1>

                <p className="text-xs sm:text-sm text-[#831843] leading-relaxed font-medium">
                  単なる得点診断ではなく、「主機能」「補助機能の欠損痛」「第三機能への直通（ジャンパー傾向）」「劣勢と盲点の価値分離」を多角的に観測。AI補助観測者（過去回答パターン類似度モデル）を搭載したレトロフューチャー認知診断システムです。
                </p>

                {/* ダーリンちゃんのお迎え */}
                <DarlingChan
                  currentComment="ねぇ、ダーリン♡ ここから先は私が案内してあげる。あなたの回答ログ、楽しみに観察させてもらうわね♡"
                />

                {/* 自認タイプ自由入力欄 */}
                <div className="text-left">
                  <SelfReportInput
                    value={selfReportedRaw}
                    onChange={setSelfReportedRaw}
                  />
                </div>

                {/* スタートボタン */}
                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleStart}
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#db2777] to-[#be185d] text-white text-sm sm:text-base font-bold rounded-2xl shadow-[0_5px_0_0_#9d174d,0_8px_16px_rgba(219,39,119,0.3)] hover:brightness-105 active:translate-y-1 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>診断を開始する [START TEST]</span>
                  </motion.button>
                  <p className="text-[11px] text-[#9d174d] font-mono mt-2">
                    全{QUESTIONS.length}問＋ダーリンちゃんの深掘り質問 / 登録不要
                  </p>
                </div>
              </div>

              {/* 3つのコア特徴カード */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left mt-8 pt-6 border-t border-[#fce7f3]">
                <div className="bg-white/80 border border-[#fbcfe8] rounded-xl p-3">
                  <div className="text-xs font-bold text-[#831843] flex items-center gap-1.5 mb-1">
                    <FontAwesomeIcon icon={faBrain} className="text-[#db2777]" />
                    <span>補助機能の欠損痛</span>
                  </div>
                  <p className="text-[11px] text-[#9d174d] leading-normal">
                    「使えなくなった時の苦痛」を測定。健全な状態でも補助機能（Te, Fe, etc.）の存在位置を特定します。
                  </p>
                </div>

                <div className="bg-white/80 border border-[#fbcfe8] rounded-xl p-3">
                  <div className="text-xs font-bold text-[#831843] flex items-center gap-1.5 mb-1">
                    <Layers className="w-3.5 h-3.5 text-[#db2777]" />
                    <span>ジャンパー型を判別</span>
                  </div>
                  <p className="text-[11px] text-[#9d174d] leading-normal">
                    第三機能を好んで使いつつも補助の痛みを抱えるジャンパー傾向を全タイプ平等に検出。
                  </p>
                </div>

                <div className="bg-white/80 border border-[#fbcfe8] rounded-xl p-3">
                  <div className="text-xs font-bold text-[#831843] flex items-center gap-1.5 mb-1">
                    <FontAwesomeIcon icon={faMicrochip} className="text-[#db2777]" />
                    <span>AI補助観測者 (ML)</span>
                  </div>
                  <p className="text-[11px] text-[#9d174d] leading-normal">
                    過去データセットとの多次元回答コサイン類似度により、統計的一致度を算出。
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ========================================================
            【PHASE 2: 診断中（クイズ画面）】
            ======================================================== */}
        {phase === 'quiz' && (
          <div className="space-y-4 my-auto">
            {/* 上部ナビゲーター：ダーリンちゃん */}
            <DarlingChan currentComment={darlingComment} />

            {/* クイズコンソール（実践課題は専用コンポーネント） */}
            {flow[currentIndex].challenge === 'se-coding' ? (
              <SeCodingChallenge
                question={flow[currentIndex]}
                onSelectOption={handleSelectOption}
                onPrev={handlePrevOption}
              />
            ) : flow[currentIndex].challenge === 'reaction' ? (
              <ReactionChallenge
                question={flow[currentIndex]}
                onSelectOption={handleSelectOption}
                onPrev={handlePrevOption}
                onReactionText={setReactionText}
              />
            ) : flow[currentIndex].challenge === 'ni-common' ? (
              <NiConvergenceChallenge
                question={flow[currentIndex]}
                onSelectOption={handleSelectOption}
                onPrev={handlePrevOption}
              />
            ) : (
            <QuizTerminal
              currentQuestion={displayQuestion}
              currentIndex={currentIndex}
              totalQuestions={flow.length}
              selectedOptionId={answers[flow[currentIndex].id]}
              onSelectOption={handleSelectOption}
              onPrev={handlePrevOption}
              observationLogs={observationLogs}
            />
            )}
          </div>
        )}

        {/* ========================================================
            【PHASE 3: 診断結果画面】
            ======================================================== */}
        {phase === 'result' && result && mlPrediction && (
          <div className="my-auto">
            <ResultReport
              result={result}
              mlPrediction={mlPrediction}
              selfReportedRaw={selfReportedRaw}
              selfReportedExtracted={parseSelfReportedType(selfReportedRaw).extracted}
              wormDefeated={wormDefeated}
              onRestart={handleRestart}
              rawAnswers={answers}
              reactionText={reactionText}
              durationSeconds={durationSeconds}
              niChallengeSeconds={niSeconds ?? undefined}
            />
          </div>
        )}

        {/* 画面下部をてくてく歩く LSI芋虫 🐛 */}
        <div className="mt-auto pt-2">
          <LsiWorm
            onWormDefeated={handleWormDefeated}
            isDefeated={wormDefeated}
          />
        </div>

      </main>

      {/* フッター */}
      <footer className="w-full bg-[#fdf2f6] border-t border-[#fbcfe8] py-3 text-center text-xs text-[#9d174d] font-mono">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-1">
          <span>レトロMBTIターミナル // 8-FUNCTION ARCHIVE</span>
          <span className="text-[11px] opacity-75">
            Designed with Retro Pink & 8-Stack Cognitive Architecture
          </span>
        </div>
      </footer>

    </div>
  );
}
