export type CognitiveFunction = 'Ni' | 'Ne' | 'Si' | 'Se' | 'Ti' | 'Te' | 'Fi' | 'Fe';

export type FunctionRole = 
  | 'dominant'   // 主機能 (第1)
  | 'auxiliary'  // 補助機能 (第2: 欠損時に強い痛み)
  | 'tertiary'   // 第三機能 (第3: 親和性高いが補助ほど欠損痛なし / ジャンパーのアクセス先)
  | 'inferior'   // 劣勢機能 (第4: 苦手だが価値・習得願望あり)
  | 'opposing'   // 対向機能 (第5)
  | 'critical'   // 批判機能 (第6)
  | 'blindspot'  // 盲点機能 (第7: 理解・考慮できるが判断基準にしない)
  | 'demon';     // 悪魔機能 (第8: 意識から最も遠い)

export interface FunctionProfile {
  functionName: CognitiveFunction;
  usage: number;         // 普段の使用・自然さ (1-5)
  value: number;         // 価値づけ・重要性 (1-5)
  painOnLoss: number;    // 欠損時の苦痛 (1-5: 補助機能判定の中核)
  aspiration: number;    // 習得願望・憧れ (1-5: 劣勢 vs 盲点の分岐)
  decisionPower: number; // 最終決定権にするか (1-5: 盲点では下がる)
  inferredRole?: FunctionRole;
}

export type QuestionCategory = 
  | 'perception'  // 知覚機能 (Ni, Ne, Si, Se)
  | 'judgment'    // 判断機能 (Ti, Te, Fi, Fe)
  | 'aux_pain'    // 補助機能の欠損痛 (Pain Test)
  | 'aspiration'  // 劣勢 vs 盲点の価値テスト (習得願望・基準)
  | 'jumper_probe'; // ジャンパー構造探索 (主-第3ループ/アクセス)

export interface QuestionOption {
  id: string;
  label: string;
  subLabel?: string;
  // この選択肢が与えるインパクト
  functionImpacts: Partial<Record<CognitiveFunction, {
    usage?: number;
    value?: number;
    painOnLoss?: number;
    aspiration?: number;
    decisionPower?: number;
  }>>;
  jumperWeight?: number; // ジャンパー傾向への寄与
  darlingComment?: string; // ダーリンちゃんのリアルタイム反応
  observationLog?: string; // コンソールに出る観測ログ
}

export interface Question {
  id: string;
  category: QuestionCategory;
  categoryLabel: string;
  title: string;
  description?: string;
  options: QuestionOption[];
  // 実践課題の種別（通常設問は undefined）
  challenge?: 'se-coding' | 'ni-common' | 'reaction';
  // 分岐設問: 特定の選択肢を選んだ場合にだけ直後へ挿入される深掘り設問。
  // キーはトリガーとなる選択肢ID。値は深掘り設問そのもの。
  followUps?: Partial<Record<string, Question>>;
}

export interface MbtiResult {
  type: string;                   // 例: "INTJ"
  subtypeName: string;            // 例: "建築家 / 戦略的設計者"
  isJumper: boolean;              // ジャンパー型フラグ
  jumperTitle?: string;           // 例: "Ni-Fi ジャンパー型"
  jumperState?: 'functional' | 'episodic' | 'blocked' | 'unknown'; // ジャンパー時の現在の橋渡し状態（Q22/Q08）
  jumperDescription?: string;     // ジャンパー型の心理構造解説
  primaryStack: {
    dominant: CognitiveFunction;
    auxiliary: CognitiveFunction;
    tertiary: CognitiveFunction;
    inferior: CognitiveFunction;
    blindspot: CognitiveFunction;
    demon: CognitiveFunction;
  };
  profiles: Record<CognitiveFunction, FunctionProfile>;
  auxPainAnalysis: {
    primaryPainFunction: CognitiveFunction;
    painSeverity: number;
    analysisText: string;
  };
  inferiorVsBlindspotAnalysis: {
    inferior: CognitiveFunction;
    blindspot: CognitiveFunction;
    measuredBlindspot: CognitiveFunction;
    blindspotProbe?: CognitiveFunction;
    analysisText: string;
  };
  darlingReview: string;          // ダーリンちゃんの個別総評
  // スタック適合度ランキング（上位3件）と1位・2位のスコア差。僅差の可視化用
  typeRanking?: { type: string; score: number }[];
  scoreMargin?: number;
}

export interface MachineLearningPrediction {
  predictedType: string;
  confidence: number;             // 類似度 (0-100%)
  topMatches: Array<{
    type: string;
    similarity: number;
  }>;
  patternInsight: string;         // 「過去のINTJ回答者の87%と共通するパターン」等
}

export interface GasSubmissionPayload {
  responseId: string;
  timestamp: string;
  selfReportedRaw: string;
  selfReportedExtracted: string;
  ruleResultType: string;
  isJumper: boolean;
  stackFormula: string;
  mlPredictionType: string;
  mlConfidence: number;
  scores: Record<CognitiveFunction, number>;
  auxPainTarget: string;
  auxPainScore: number;
  inferiorCandidate: string;
  blindspotCandidate: string;
  wormDefeated: boolean;
  durationSeconds: number;
  userFeedback: string;
  answers: Record<string, string>;
  darlingReview: string; // ダーリンちゃんの個別総評
}
