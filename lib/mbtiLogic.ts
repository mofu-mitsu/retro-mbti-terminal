import { CognitiveFunction, FunctionProfile, MbtiResult, Question } from './types';
import { QUESTIONS, AXIS_CONFLICT_QUESTIONS } from './questions';

export const TYPE_STACKS: Record<string, {
  name: string;
  dominant: CognitiveFunction;
  auxiliary: CognitiveFunction;
  tertiary: CognitiveFunction;
  inferior: CognitiveFunction;
  opposing: CognitiveFunction;
  critical: CognitiveFunction;
  blindspot: CognitiveFunction;
  demon: CognitiveFunction;
  description: string;
}> = {
  INTJ: {
    name: '建築家 / 戦略的構想者',
    dominant: 'Ni', auxiliary: 'Te', tertiary: 'Fi', inferior: 'Se',
    opposing: 'Ne', critical: 'Ti', blindspot: 'Fe', demon: 'Si',
    description: '内なるビジョンと包括的パターン（Ni）を、客観的な基準や計画・秩序立った実行システム（Te）へ落とし込む戦略家。'
  },
  INFJ: {
    name: '提唱者 / 共感洞察者',
    dominant: 'Ni', auxiliary: 'Fe', tertiary: 'Ti', inferior: 'Se',
    opposing: 'Ne', critical: 'Fi', blindspot: 'Te', demon: 'Si',
    description: '物事の深層パターンや意味を見抜く洞察（Ni）を、周囲との調和や人としての配慮・情緒的な絆（Fe）に捧げる精神的導き手。'
  },
  INTP: {
    name: '論理学者 / 仕組みの探求者',
    dominant: 'Ti', auxiliary: 'Ne', tertiary: 'Si', inferior: 'Fe',
    opposing: 'Te', critical: 'Ni', blindspot: 'Se', demon: 'Fi',
    description: '「なぜそう動くのか」を自分の頭で納得するまで掘り下げ（Ti）、未知なる可能性や仮説の拡散（Ne）で知的好奇心を広げる思索者。無駄なルールや無意味な慣習を嫌い、自分が納得する論理と手法で作業を最小の労力に圧縮しようとする、省エネ志向も出やすい。'
  },
  INFP: {
    name: '仲介者 / 魂の探求者',
    dominant: 'Fi', auxiliary: 'Ne', tertiary: 'Si', inferior: 'Te',
    opposing: 'Fe', critical: 'Ni', blindspot: 'Se', demon: 'Ti',
    description: '揺るぎない個人の真実と純粋な好悪・共鳴（Fi）を、豊かな発想と詩的メタファー（Ne）で紡ぎ出す求道者。'
  },
  ENTJ: {
    name: '指揮官 / 秩序の統率者',
    dominant: 'Te', auxiliary: 'Ni', tertiary: 'Se', inferior: 'Fi',
    opposing: 'Ti', critical: 'Ne', blindspot: 'Si', demon: 'Fe',
    description: '客観的な評価基準・公平な秩序・効率的計画（Te）を、長期的ビジョン（Ni）によって現実世界に打ち立てるリーダー。'
  },
  ENTP: {
    name: '討論者 / 知的発明家',
    dominant: 'Ne', auxiliary: 'Ti', tertiary: 'Fe', inferior: 'Si',
    opposing: 'Ni', critical: 'Te', blindspot: 'Fi', demon: 'Se',
    description: '縦横無尽の着想と可能性の追求（Ne）を、「なぜそうなるか」の独自分解と納得（Ti）で解剖するアイデアの創造者。'
  },
  ENFJ: {
    name: '主人公 / 人心統合者',
    dominant: 'Fe', auxiliary: 'Ni', tertiary: 'Se', inferior: 'Ti',
    opposing: 'Fi', critical: 'Ne', blindspot: 'Si', demon: 'Te',
    description: '周囲の調和や礼節・みんなの気持ち（Fe）を牽引し、物事の意味や方向性のビジョン（Ni）へと導く生粋のコミュニケーター。'
  },
  ENFP: {
    name: '運動家 / 情熱の冒険者',
    dominant: 'Ne', auxiliary: 'Fi', tertiary: 'Te', inferior: 'Si',
    opposing: 'Ni', critical: 'Fe', blindspot: 'Ti', demon: 'Se',
    description: '無限の可能性（Ne）に胸を躍らせ、自分の心が本当に共鳴し惹かれる情熱（Fi）へと純真に駆け出すインスピレーター。'
  },
  ISTJ: {
    name: '管理者 / 堅牢なる守護者',
    dominant: 'Si', auxiliary: 'Te', tertiary: 'Fi', inferior: 'Ne',
    opposing: 'Se', critical: 'Ti', blindspot: 'Fe', demon: 'Ni',
    description: '蓄積された実績と確実な事実（Si）を基盤に、規律と秩序ある実行システム（Te）で現実を着実に構築する番人。'
  },
  ISFJ: {
    name: '擁護者 / 規範と献身の庇護者',
    dominant: 'Si', auxiliary: 'Fe', tertiary: 'Ti', inferior: 'Ne',
    opposing: 'Se', critical: 'Fi', blindspot: 'Te', demon: 'Ni',
    description: '確かな記憶と日常の細部（Si）を慈しみ、感謝や礼儀・周囲との調和（Fe）を重んじて身近な人の平穏を支える支柱。'
  },
  ESTJ: {
    name: '幹部 / 秩序の執行者',
    dominant: 'Te', auxiliary: 'Si', tertiary: 'Ne', inferior: 'Fi',
    opposing: 'Ti', critical: 'Se', blindspot: 'Ni', demon: 'Fe',
    description: '客観的なルール・効率・計画的実行（Te）を、実績ある標準的手法（Si）によって社会組織に定着させる実務家。'
  },
  ESFJ: {
    name: '領事 / 和合の世話役',
    dominant: 'Fe', auxiliary: 'Si', tertiary: 'Ne', inferior: 'Ti',
    opposing: 'Fi', critical: 'Se', blindspot: 'Ni', demon: 'Te',
    description: '周囲の協調性や礼儀・温かな人間関係（Fe）を、確実な気配りと日常の慣習（Si）によって守り育むコミュニティの要。'
  },
  ISTP: {
    name: '巨匠 / 精密なる技術者',
    dominant: 'Ti', auxiliary: 'Se', tertiary: 'Ni', inferior: 'Fe',
    opposing: 'Te', critical: 'Si', blindspot: 'Ne', demon: 'Fi',
    description: '自分の頭で仕組みを分解・納得し（Ti）、今この瞬間の現実即応と職人技（Se）で現象を捉えるプラグマティスト。'
  },
  ISFP: {
    name: '冒険家 / 審美の表現者',
    dominant: 'Fi', auxiliary: 'Se', tertiary: 'Ni', inferior: 'Te',
    opposing: 'Fe', critical: 'Si', blindspot: 'Ne', demon: 'Ti',
    description: '胸に秘めた独自の美意識と好悪（Fi）を、五感を通じたリアルタイムな表現と身体性（Se）で体現する芸術肌。'
  },
  ESTP: {
    name: '起業家 / 現場の支配者',
    dominant: 'Se', auxiliary: 'Ti', tertiary: 'Fe', inferior: 'Ni',
    opposing: 'Si', critical: 'Te', blindspot: 'Fi', demon: 'Ne',
    description: '現実のダイナミズムと生の刺激（Se）を全身で体験し、瞬時に仕組みを見抜く切れ味ある判断（Ti）でその場を生き切る挑戦者。'
  },
  ESFP: {
    name: 'エンターテイナー / 祝祭の主人公',
    dominant: 'Se', auxiliary: 'Fi', tertiary: 'Te', inferior: 'Ni',
    opposing: 'Si', critical: 'Fe', blindspot: 'Ti', demon: 'Ne',
    description: '今この瞬間の興奮と現実の輝き（Se）を全身で浴び、自分自身の自然な喜び（Fi）を周囲に放電するスター。'
  }
};

const ALL_FUNCTIONS: CognitiveFunction[] = ['Ni', 'Ne', 'Si', 'Se', 'Ti', 'Te', 'Fi', 'Fe'];

/**
 * 回答配列と隠し加点（芋虫撃破ボーナス等）から8機能のプロフィールを集計
 */
/**
 * 分岐（深掘り）を含む全設問のフラットリスト（正規化の最大値計算用）
 */
export function allQuestionsFlat(): Question[] {
  const out: Question[] = [];
  const seen = new Set<string>();
  QUESTIONS.forEach((q) => {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      out.push(q);
    }
    if (q.followUps) {
      Object.values(q.followUps).forEach((f) => {
        // 同じ深掘り設問が複数の選択肢から参照される場合は1回だけ数える
        if (f && !seen.has(f.id)) {
          seen.add(f.id);
          out.push(f);
        }
      });
    }
  });
  Object.values(AXIS_CONFLICT_QUESTIONS).forEach((q) => {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      out.push(q);
    }
  });
  return out;
}

/**
 * 回答に応じて実際に提示された設問リスト（選ばれた分岐のみ含む）
 */
function effectiveQuestions(answers: Record<string, string>): Question[] {
  const out: Question[] = [];
  QUESTIONS.forEach((q) => {
    out.push(q);
    const ans = answers[q.id];
    if (ans && q.followUps && q.followUps[ans]) {
      out.push(q.followUps[ans]!);
    }
  });
  Object.values(AXIS_CONFLICT_QUESTIONS).forEach((q) => {
    if (answers[q.id]) out.push(q);
  });
  return out;
}

export function calculateFunctionProfiles(
  answers: Record<string, string>,
  bonus: { Te?: number; Se?: number } = {}
): Record<CognitiveFunction, FunctionProfile> {
  const initialProfiles: Record<CognitiveFunction, FunctionProfile> = {
    Ni: { functionName: 'Ni', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Ne: { functionName: 'Ne', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Si: { functionName: 'Si', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Se: { functionName: 'Se', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Ti: { functionName: 'Ti', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Te: { functionName: 'Te', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Fi: { functionName: 'Fi', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 },
    Fe: { functionName: 'Fe', usage: 10, value: 10, painOnLoss: 5, aspiration: 5, decisionPower: 5 }
  };

  effectiveQuestions(answers).forEach((q) => {
    const selectedOptionId = answers[q.id];
    if (!selectedOptionId || selectedOptionId === 'NONE') return; // ピンとこない場合はスキップ（中立）

    const opt = q.options.find((o) => o.id === selectedOptionId);
    if (!opt) return;

    if (opt.functionImpacts) {
      Object.entries(opt.functionImpacts).forEach(([fn, impacts]) => {
        const fKey = fn as CognitiveFunction;
        if (!initialProfiles[fKey]) return;
        if (impacts.usage) initialProfiles[fKey].usage += impacts.usage * 3;
        if (impacts.value) initialProfiles[fKey].value += impacts.value * 3;
        if (impacts.painOnLoss) initialProfiles[fKey].painOnLoss += impacts.painOnLoss * 4;
        if (impacts.aspiration) initialProfiles[fKey].aspiration += impacts.aspiration * 3;
        if (impacts.decisionPower) initialProfiles[fKey].decisionPower += impacts.decisionPower * 3;
      });
    }
  });

  // 暗示Neの全体割引（2026-12-21 みつき判断：分岐の割引を強める）:
  // Q03FでB「触れると広がる」/C「閉ざされると開きたくなる」を選んだ人は、
  // Neが主導・補助の「自分で湧いて外に出る」形ではなく暗示側の出方。
  // Q03分だけでなく、Q01・Q07・Q24・Q25等で積み上がったNe使用・価値の
  // 加点分全体を0.3倍に割り引く（初期値10は残す）。ISFP等のスタックに
  // Neは入っていないため、暗示の価値も主導級には残さない。
  // SEIさんパターン（2026/12/21 0:13、自認INFPとISFPの間）で再計算し、
  // Q07Fの束ね分離と合わせてENTPから外れる幅として0.3を選んだ。
  // Q03F未回答の既存回答には影響しない。
  if (answers['Q03F'] === 'B' || answers['Q03F'] === 'C') {
    if (initialProfiles.Ne.usage > 10) {
      initialProfiles.Ne.usage = 10 + (initialProfiles.Ne.usage - 10) * 0.3;
    }
    if (initialProfiles.Ne.value > 10) {
      initialProfiles.Ne.value = 10 + (initialProfiles.Ne.value - 10) * 0.3;
    }
  }

  // 隠しボーナス（芋虫撃破ボーナス）
  if (bonus.Te) {
    initialProfiles.Te.usage += bonus.Te * 2;
    initialProfiles.Te.value += bonus.Te * 2;
  }
  if (bonus.Se) {
    initialProfiles.Se.usage += bonus.Se * 2;
    initialProfiles.Se.value += bonus.Se * 2;
  }

  // 次元ごとの正規化:
  // 設問によって加点機会の多い機能（判断機能など）と少ない機能（知覚機能）の
  // 機会格差を消すため、各機能・各次元の理論最大値で割って 0-50 に揃える。
  // 初期値を外す案は既存回答69件で回帰確認したところ、知覚機能の
  // decisionPower満点がSi/Se主機能側も支えており、外すと判定全体が崩れたため不採用。
  // 代わりにタイプ得点側で第三機能の重みを下げ、シャドウ位置に小さく加点する。
  // painOnLoss は補助機能判定の絶対閾値に使うため生値のまま残す。
  const DIMS = ['usage', 'value', 'decisionPower'] as const;
  const MULT: Record<string, number> = { usage: 3, value: 3, decisionPower: 3 };
  const BASE: Record<string, number> = { usage: 10, value: 10, decisionPower: 5 };
  const maxima: Record<CognitiveFunction, Record<string, number>> = {} as any;
  ALL_FUNCTIONS.forEach((fn) => {
    maxima[fn] = {};
    DIMS.forEach((dim) => {
      let max = BASE[dim];
      // Q05Fは価値の振り分け専用の深掘り。正の加点を分母に入れると
      // 既存回答（深掘りなし）の正規化まで変わって判定が動くため除外する
      // （含めると自認一致45→42/104に悪化した）。
      allQuestionsFlat().filter((q) => q.id !== 'Q05F' && q.id !== 'Q26FB' && !q.id.startsWith('Q29')).forEach((q) => {
        let qMax = 0;
        q.options.forEach((o) => {
          const v = o.functionImpacts?.[fn]?.[dim];
          if (v && v > qMax) qMax = v;
        });
        max += qMax * MULT[dim];
      });
      maxima[fn][dim] = max;
    });
  });
  ALL_FUNCTIONS.forEach((fn) => {
    const p = initialProfiles[fn];
    DIMS.forEach((dim) => {
      let max = maxima[fn][dim];
      // value次元は加点機会の格差が大きい（Ne/Siは2問・理論最大25、
      // Te/Feは7問・52〜64）。そのまま正規化するとQ05でNeを選ぶだけで
      // 価値が+24跳ね、1問の価値表明が主機能級の重みを持ってしまう。
      // 分母に下限40を設けて跳ね幅を均す（Ne/SiのQ05は+24→+15）。
      // 既存回答252件（重複除去189件）で回帰確認し、下限40が
      // 自認一致・INTP自認スライス・56行目ISTJ判定のバランスで最良だった。
      if (dim === 'value') max = Math.max(max, 40);
      if (max > 0) {
        (p as any)[dim] = Math.round(((p as any)[dim] / max) * 50 * 10) / 10;
      }
    });
  });

  return initialProfiles;
}


/**
 * decisionPowerの初期値フロア（無回答でも残る正規化後の値）。
 * Ne/Si/SeはdecisionPowerの加点機会がゼロのため初期値5がそのまま
 * 満点50になり、Niも14.7と高い。これをそのまま盲点ペナルティに使うと、
 * Se盲点のINTP/INFPが常時-30点、Ne盲点のISTP/ISFPも常時-30点を食らう。
 * ペナルティはフロアを上回った分（＝実際に決定権として使われている分）
 * だけに掛けることで、知覚機能の初期値満点を除外する。
 */
let decisionPowerFloors: Record<CognitiveFunction, number> | null = null;
function decisionPowerFloor(fn: CognitiveFunction): number {
  if (!decisionPowerFloors) {
    decisionPowerFloors = {} as Record<CognitiveFunction, number>;
    ALL_FUNCTIONS.forEach((f) => {
      let max = 5;
      allQuestionsFlat().filter((q) => q.id !== 'Q05F' && q.id !== 'Q26FB' && !q.id.startsWith('Q29')).forEach((q) => {
        let qMax = 0;
        q.options.forEach((o) => {
          const v = o.functionImpacts?.[f]?.decisionPower;
          if (v && v > qMax) qMax = v;
        });
        max += qMax * 3;
      });
      decisionPowerFloors![f] = (5 / max) * 50;
    });
  }
  return decisionPowerFloors[fn];
}

/**
 * 総合スコア算出と16タイプ判定・ジャンパー判定（全タイプ平等アルゴリズム）
 */
export function evaluateMbtiResult(
  profiles: Record<CognitiveFunction, FunctionProfile>,
  answers: Record<string, string>,
  wormDefeated: boolean
): MbtiResult {
  // ジャンパー探索設問の寄与ウェイトを集計
  let jumperScore = 0;
  effectiveQuestions(answers).forEach((q) => {
    const selectedOptId = answers[q.id];
    if (!selectedOptId || selectedOptId === 'NONE') return;
    const opt = q.options.find((o) => o.id === selectedOptId);
    if (opt && opt.jumperWeight) {
      jumperScore += opt.jumperWeight;
    }
  });

  // 各機能の総合力 = (使用度 * 1.2) + (価値 * 1.0) + (決定権 * 0.4)
  // 決定権は知覚機能（Ne/Si/Se）で初期値満点50のまま残るため、
  // 0.8倍だと無回答でも40点換算の底上げになる（Se使用が低くても
  // Se総合がNi総合に並び、Ni主導がISTPに倒れる主因）。
  // 実際に使われている使用度を重く、決定権を軽くする。
  // 既存回答252件（重複除去189件・自認99件）で回帰確認し、
  // 自認一致33→40、ENTP自認一致4/7→5/7、INTP自認のENTP判定2→1。
  const compositeScores: Record<CognitiveFunction, number> = {} as any;
  ALL_FUNCTIONS.forEach((fn) => {
    const p = profiles[fn];
    compositeScores[fn] = p.usage * 1.2 + p.value * 1.0 + p.decisionPower * 0.4;
  });

  // 主機能の複合スコアが2位に大差（1.3倍以上）をつけて突出している場合は、
  // その機能を主機能に固定してスタックを選ぶ（使用過多の第三機能などに引っ張られすぎない範囲で、
  // 本人の主導権が明確なケースを優先する）。拮抗している場合は固定せず全スタックで判定する。
  const sortedComposites = [...ALL_FUNCTIONS].sort(
    (a, b) => compositeScores[b] - compositeScores[a]
  );
  // Ne/Si/SeはdecisionPower初期値満点（50×0.8=40点換算）と価値フロアで
  // 総合力が底上げされているため、通常の1.3倍では主機能ロックが
  // 発動しやすい（INTP自認がNeロックでENTPに倒れる主因の一つ）。
  // 底上げ分だけ閾値を1.6倍に厳しくする。
  // NiはdecisionPowerフロアが14.7とNe/Si/Se（50）よりずっと低く、
  // 総合力の底上げが小さい。1.3倍ではNi総合が1位でもロックされず、
  // Te補助欠損痛の弱いNi主導がISTPに吸われていた（289・330行目）。
  // Niだけ閾値を1.1倍に下げると、既存回答356行（重複除去266件・
  // 自認146件）で反転は4件のみ、全てINTJ側への移動で自認一致59→62、
  // INTJ自認11→14/28、他タイプ自認の一致は全て維持された。
  const lockThreshold =
    sortedComposites[0] === 'Ni'
      ? 1.1
      : ['Ne', 'Si', 'Se'].includes(sortedComposites[0])
        ? 1.6
        : 1.3;
  const lockedDominant: CognitiveFunction | null =
    compositeScores[sortedComposites[0]] >= compositeScores[sortedComposites[1]] * lockThreshold
      ? sortedComposites[0]
      : null;

  // Q18/Q19（急かされる作業テストとその感想）由来のSe欠損痛は、
  // 文面自体が劣勢Seの苦手・消耗を聞いているため、補助Se（ISFP/ISTP）の
  // 証拠として満額カウントしない。補助痛評価からは原則除外し、劣勢Se側で
  // 別軸評価する（下記）。これをしないとNi主導・INFPの劣勢Seの痛みが
  // ISTP/ISFPの補助痛に転用されて吸われる（166・111行目、INFP自認0/12）。
  // ただしQ19-A「急かされるのが本当に苦手」は、自分のペースを乱される
  // 痛みとして補助Se（ISFP等）の実感でもある。深掘りQ19Fで理由を
  // 聞き分け、A「自分のペース・感覚を乱される」なら半分だけ補助痛に
  // 残す（Se欠損痛12→6を補助Se評価に算入、除外は6）。
  // B「考えがまとまらない・理想と現実のギャップ」は劣勢Se（INxJ）側
  // として全額除外する。深掘り回答がない既存回答も全額除外のまま。
  // 無条件に半分残す案は既存回答261行（重複除去197件・自認103件）で
  // 自認一致45→44、INFP自認3→2件（251行目がISFPへ反転）と悪化した
  // ため、深掘りで振り分ける形にした（ISFP自認は3→4件に改善していた）。
  let sePainFromRushedTask = 0;
  effectiveQuestions(answers).forEach((q) => {
    if (q.id !== 'Q18' && q.id !== 'Q19') return;
    const opt = q.options.find((o) => o.id === answers[q.id]);
    const pain = opt?.functionImpacts?.Se?.painOnLoss;
    if (pain) {
      const counted = pain * 4; // painOnLossは×4で集計される
      const keepHalf = q.id === 'Q19' && opt?.id === 'A' && answers['Q19F'] === 'A';
      sePainFromRushedTask += keepHalf ? counted / 2 : counted;
    }
  });
  const auxiliaryPain = (fn: CognitiveFunction): number =>
    fn === 'Se'
      ? Math.max(0, profiles.Se.painOnLoss - sePainFromRushedTask)
      : profiles[fn].painOnLoss;

  // 16タイプのスタック適合度を平等に計算
  let bestType = 'INTJ';
  let bestScore = -9999;

  const stackScores: { type: string; score: number }[] = [];

  Object.entries(TYPE_STACKS)
    .filter(([, stack]) => !lockedDominant || stack.dominant === lockedDominant)
    .forEach(([typeKey, stack]) => {
    let score = 0;
    // 主機能：日常使用度と価値が最も重視される
    score += compositeScores[stack.dominant] * 2.0;
    // 補助機能：総合力に加え、欠損時の苦痛（painOnLoss）を評価する。
    // 欠損痛は劣勢位置でも発火する（例：Ni主導のSe欠損痛がISTPの
    // 補助痛として×1.4で効く）ため、補助総合力と同率にはしない。
    score += compositeScores[stack.auxiliary] * 1.4;
    score += auxiliaryPain(stack.auxiliary) * 1.0;
    // 第三機能：親和性（主×2.0・補助×1.4に対して重すぎると、
    // 第三に強い機能を持つ別タイプへ引っ張られるため0.5に抑える）
    score += compositeScores[stack.tertiary] * 0.5;
    // シャドウ位置（反対・批判）：主・補助ほどではないが、強い場合は
    // そのスタックの持ち主である傍証になるため小さく加点する
    // （例：LSIの強いTi/SeをISTJ側でも拾う）
    score += compositeScores[stack.opposing] * 0.15;
    score += compositeScores[stack.critical] * 0.15;
    // 劣勢機能：使用度が低く、かつ憧れ（aspiration）が高い場合に適度なボーナス
    score += profiles[stack.inferior].aspiration * 1.0;
    score -= profiles[stack.inferior].usage * 0.4;
    // 盲点機能：決定権が低い場合に適合。
    // ただし知覚機能（特にNe/Si/Se）のdecisionPowerは初期値満点のため、
    // フロア超過分だけをペナルティ対象にする（decisionPowerFloor参照）
    score -=
      Math.max(0, profiles[stack.blindspot].decisionPower - decisionPowerFloor(stack.blindspot)) * 0.6;
    // 劣勢Fi（ExTJ）：Fiの欠損痛は補助機能だけでなく劣勢・暗示の位置でも発火する
    // （弱いのに欠けると痛い）。Fi痛を補助位置の評価（×1.4）とは別軸で微加点する
    if (stack.inferior === 'Fi') {
      score += profiles.Fi.painOnLoss * 0.3;
    }
    // 劣勢Se（INxJ）：Seの欠損痛も劣勢位置で発火する（急かされる作業への
    // 消耗など）。Fi劣勢と同じ原則で、補助位置の評価とは別軸で微加点する。
    // 既存回答252件（重複除去189件・自認99件）で回帰確認し、
    // Q18/Q19除外と合わせて自認一致40→44、INFP自認0→3/12、
    // 166行目INFJ1位、ENTP自認5/7・56行目ISTJ維持。
    if (stack.inferior === 'Se') {
      score += profiles.Se.painOnLoss * 0.3;
    }

    stackScores.push({ type: typeKey, score });
    if (score > bestScore) {
      bestScore = score;
      bestType = typeKey;
    }
  });

  // ランキング（上位3件）と僅差判定用のマージン
  const typeRanking = [...stackScores].sort((a, b) => b.score - a.score).slice(0, 3);
  const scoreMargin =
    typeRanking.length >= 2 ? typeRanking[0].score - typeRanking[1].score : 999;

  const chosenStack = TYPE_STACKS[bestType];

  // ジャンパー型判定（記事「ジャンパー型について語る」の定義に準拠）：
  // 条件：
  // 1. ジャンパー探索設問（Q06/Q07のペア直通、Q08の橋渡しの断絶、Q15の欠損痛）で
  //    主機能→第三機能の直通パターンが実際に選ばれている（jumperScore >= 3）
  // 2. それでも補助機能の「欠損時の苦痛（painOnLoss）」が一定以上ある
  //    （痛みがなければジャンパーではなく、単に別のタイプとして扱う）
  const auxPain = profiles[chosenStack.auxiliary].painOnLoss;

  const rawJumper = jumperScore >= 3 && auxPain >= 12;

  // 現在の橋渡し状態（Q22優先、未回答ならQ08で補完）：
  // 「欠損痛」は不調時の記憶として出やすいため、ジャンパー判定を
  // 「今も続く癖」か「不調時に出る癖」かで読み分ける。
  let jumperState: 'functional' | 'episodic' | 'blocked' | 'unknown' = 'unknown';
  if (answers['Q22'] === 'A') jumperState = 'functional';
  else if (answers['Q22'] === 'B') jumperState = 'episodic';
  else if (answers['Q22'] === 'C') jumperState = 'blocked';
  else if (answers['Q08'] === 'A') jumperState = 'functional';

  // 現在の橋渡しが機能している場合は、ジャンパーとは読まず本来の型として扱う
  const isJumper = rawJumper && jumperState !== 'functional';

  const jumperTitle = isJumper
    ? jumperState === 'episodic'
      ? `${chosenStack.dominant}-${chosenStack.tertiary} ジャンパー傾向（不調時に出る癖）`
      : `${chosenStack.dominant}-${chosenStack.tertiary} ジャンパー型`
    : undefined;

  let jumperDescription = '';
  if (isJumper) {
    if (bestType === 'INTJ') {
      jumperDescription = '【INTJ (Ni-Fiジャンパー傾向)】：補助機能のTe（現実の実行・システム化）を一時的にスキップし、主機能のNi（抽象的洞察）から直接第三機能のFi（内面的な好悪・自己の琴線）へ深くダイブするショートカットが見られます。しかし、単に内省に浸るだけのタイプと決定的に異なるのは、「現実に実行して成果として具現化できないこと（Teの欠損）」に対して極めて強い苦痛・焦燥感を抱く点です。Teの補助機能としての構造的位置が確実に存在しています。';
    } else if (bestType === 'INTP') {
      jumperDescription = '【INTP (Ti-Siジャンパー傾向)】：補助機能のNe（外へのアイデア拡散・実証）を経由せず、主機能のTi（原理構築）と第三機能のSi（過去の確実な蓄積・内部データ）を直接往復し内省に引きこもる傾向があります。しかしNeの可能性や知見が閉ざされることには強い閉塞感を覚えます。';
    } else if (bestType === 'INFJ') {
      jumperDescription = '【INFJ (Ni-Tiジャンパー傾向)】：主機能のNi（深層洞察）と第三機能のTi（自分の頭で仕組みを理解し、納得するまで掘り下げる思考）の内向きループに没頭しやすい構造です。しかし対人的な温もりや情緒の連帯（Fe）が遮断された際の心理的苦痛（Fe欠損痛）は極めて強く、Feが構造上の補助機能として強固に機能しています。';
    } else {
      jumperDescription = `【${bestType} (${chosenStack.dominant}-${chosenStack.tertiary}ジャンパー傾向)】：補助機能（${chosenStack.auxiliary}）を介さずに、主機能（${chosenStack.dominant}）から第三機能（${chosenStack.tertiary}）へダイレクトにアクセスする傾向が観測されました。しかし補助機能（${chosenStack.auxiliary}）が欠損した際の苦痛は非常に高く、精神システムの推進力として確実に位置づけられています。`;
    }
  } else {
    jumperDescription = `【標準スタック稼働型】：主機能（${chosenStack.dominant}）と補助機能（${chosenStack.auxiliary}）がスムーズに連動し、知覚と判断の健全なパイプラインが形成されています。第三機能（${chosenStack.tertiary}）はバランスの良い補佐役として機能しています。`;
    if (rawJumper && jumperState === 'functional') {
      jumperDescription += '【補足】ジャンパー的な欠損痛の回答も見られましたが、現在の橋渡しが機能しているため、ジャンパーとは読まず本来の型として判定します。欠損痛は不調時に出る傾向として記録されます。';
    }
  }

  if (isJumper && jumperState === 'episodic') {
    jumperDescription += 'ただし現在の状態としては、普段は橋渡しができており、欠損痛は調子が悪い時に強く出る傾向です。ジャンパー判定は「調子の波」として読むのが近いです。';
  }

  // 補助機能欠損痛の分析テキスト
  // 実測で最も強い欠損痛が補助機能と大きくズレる場合は、盲点と同じく実測側も併記する
  // （例：タイプ上はNe補助でも、回答全体ではTeの欠損痛が突出しているケース）
  const maxPainFn = (Object.keys(profiles) as CognitiveFunction[]).reduce(
    (max, fn) => (profiles[fn].painOnLoss > profiles[max].painOnLoss ? fn : max)
  );
  let auxPainText = getAuxPainAnalysisText(bestType, chosenStack.auxiliary, auxPain);
  if (maxPainFn !== chosenStack.auxiliary && profiles[maxPainFn].painOnLoss >= auxPain + 10) {
    auxPainText += `\n\n【実測の欠損痛 ${maxPainFn}】：なお、回答全体で最も強く出た欠損痛は ${maxPainFn}（${profiles[maxPainFn].painOnLoss}）でした。タイプ理論上の補助機能（${chosenStack.auxiliary}）の欠損痛（${auxPain}）とは別に、実測ではこちらが際立っています。封じられたときの苦痛が強い機能は、本人が思う以上に日常の推進力になっている可能性があります。`;
  }
  const auxPainAnalysis = {
    primaryPainFunction: chosenStack.auxiliary,
    painSeverity: auxPain,
    analysisText: auxPainText
  };

  // 実測盲点：価値（value）と決定権（decisionPower）の合計が最も低い機能を、本人の盲点として読む。
  // 決定権は初期値フロア超過分だけ数える（Ne/Si/Seの満点50で盲点候補から外れる歪み防止）
  const measuredBlindspot = (Object.keys(profiles) as CognitiveFunction[]).reduce(
    (lowest, fn) => {
      const score =
        profiles[fn].value + Math.max(0, profiles[fn].decisionPower - decisionPowerFloor(fn));
      const lowestScore =
        profiles[lowest].value +
        Math.max(0, profiles[lowest].decisionPower - decisionPowerFloor(lowest));
      if (score < lowestScore) return fn;
      if (score === lowestScore && profiles[fn].decisionPower < profiles[lowest].decisionPower) return fn;
      return lowest;
    }
  );

  // Q11深掘り（Q11F）で直接申告された盲点候補。「判断材料に入ってこないもの」として選択肢と1対1対応させる
  const BLINDSPOT_PROBE_MAP: Record<string, CognitiveFunction> = {
    A: 'Ni', B: 'Ne', C: 'Si', D: 'Se', E: 'Ti', F: 'Te', G: 'Fi', H: 'Fe'
  };
  const blindspotProbe = answers['Q11F'] ? BLINDSPOT_PROBE_MAP[answers['Q11F']] : undefined;
  let probeText = '';
  if (blindspotProbe) {
    if (blindspotProbe === measuredBlindspot) {
      probeText = `\n\n【盲点の直接申告 ${blindspotProbe}】：深掘りで「判断の材料に入ってこない」と申告されたものも ${blindspotProbe} で、実測盲点と一致しました。`;
    } else if (blindspotProbe === chosenStack.blindspot) {
      probeText = `\n\n【盲点の直接申告 ${blindspotProbe}】：申告された盲点はタイプ理論上の盲点（${chosenStack.blindspot}）と一致しました。ただし回答全体の実測では ${measuredBlindspot} の方がより低く出ています。`;
    } else {
      probeText = `\n\n【盲点の直接申告 ${blindspotProbe}】：申告された盲点は ${blindspotProbe} でしたが、回答全体の実測では ${measuredBlindspot} が最も低く出ました。盲点は自覚しにくいものなので、ここでは実測側を優先して読みます。`;
    }
  }

  // 劣勢 vs 盲点の分析テキスト
  const inferiorVsBlindspotAnalysis = {
    inferior: chosenStack.inferior,
    blindspot: chosenStack.blindspot,
    measuredBlindspot,
    blindspotProbe,
    analysisText:
      getInferiorBlindspotText(bestType, chosenStack.inferior, chosenStack.blindspot, profiles) +
      '\n\n' +
      getMeasuredBlindspotText(bestType, measuredBlindspot, chosenStack.blindspot) +
      probeText
  };

  // ダーリンちゃんの個別総評
  const darlingReview = generateDarlingReview(bestType, isJumper, chosenStack, wormDefeated);

  return {
    type: bestType,
    subtypeName: chosenStack.name,
    isJumper,
    jumperTitle,
    jumperState,
    jumperDescription,
    primaryStack: {
      dominant: chosenStack.dominant,
      auxiliary: chosenStack.auxiliary,
      tertiary: chosenStack.tertiary,
      inferior: chosenStack.inferior,
      blindspot: chosenStack.blindspot,
      demon: chosenStack.demon
    },
    profiles,
    auxPainAnalysis,
    inferiorVsBlindspotAnalysis,
    darlingReview,
    typeRanking,
    scoreMargin
  };
}

/**
 * E/I拮抗の追加質問（Q29系）を出すかどうかを判定する。
 * 判定上位2タイプが主機能・補助機能の入れ替わりペア（INTJ⇔ENTJ等）で、
 * スコア差が25以内の時だけ、そのペア用の質問を返す。
 * 既存回答1009件（重複除去）では223件（約22%）が該当した（2026-12-15に15→25へ拡大）。
 * 自認タイプは条件に使わない（自認に寄せる質問にしないため）。
 * 既に回答済みの場合はその質問を返す（出題フローから消えないように）。
 */
export function getAxisConflictQuestion(
  answers: Record<string, string>,
  bonus: { Te?: number; Se?: number } = {}
): Question | null {
  const answered = Object.values(AXIS_CONFLICT_QUESTIONS).find((q) => answers[q.id]);
  if (answered) return answered;

  const profiles = calculateFunctionProfiles(answers, bonus);
  const result = evaluateMbtiResult(profiles, answers, false);
  const ranking = result.typeRanking ?? [];
  if (ranking.length < 2) return null;

  const [first, second] = ranking;
  const firstStack = TYPE_STACKS[first.type];
  const secondStack = TYPE_STACKS[second.type];
  const isFlipPair =
    firstStack.dominant === secondStack.auxiliary &&
    firstStack.auxiliary === secondStack.dominant;
  if (!isFlipPair) return null;
  if ((result.scoreMargin ?? 999) > 25) return null;

  const key = `${firstStack.dominant}-${firstStack.auxiliary}`;
  const reverseKey = `${firstStack.auxiliary}-${firstStack.dominant}`;
  return AXIS_CONFLICT_QUESTIONS[key] ?? AXIS_CONFLICT_QUESTIONS[reverseKey] ?? null;
}

function getAuxPainAnalysisText(type: string, aux: CognitiveFunction, score: number): string {
  if (aux === 'Te') {
    return '【Te補助の欠損痛が確認】：頭の中にどれほど構想や秩序のイメージがあっても、「それを現実に実行できない」「客観的な基準や手順を整えて滞りなく形にできない」状態に対して激しい焦燥感と無力感を覚える傾向が強く出ています。Teがあなたの精神システムを現実へ着地させる必須の補助輪である証拠です。';
  }
  if (aux === 'Fe') {
    return '【Fe補助の欠損痛が確認】：周囲の人々との礼節・協調・配慮のやり取りが断たれ、人間関係の和から孤立した状態に対して強い苦痛を覚えます。人との繋がりや社会的調和があってこそ、あなたの主機能が安心して世界へ展開できます。';
  }
  if (aux === 'Ne') {
    return '【Ne補助の欠損痛が確認】：未知のものへの好奇心や、新しい仮説・自由な選択肢・多角的な発想が閉ざされたときに強い精神的閉塞感（思考の窒息）を感じます。外的な可能性の広がりが思考の燃料となっています。';
  }
  if (aux === 'Si') {
    return '【Si補助の欠損痛が確認】：日常の確実な手順や過去の安全な蓄積が急激に失われると強い動揺を覚えます。確固たる基盤の存在が不可欠です。';
  }
  if (aux === 'Se') {
    return '【Se補助の欠損痛が確認】：現実の生の手応えや、今この瞬間のダイナミズムから切り離されると生気を失います。現実の現場との直接の触れ合いが活力の源泉です。';
  }
  if (aux === 'Ti') {
    return '【Ti補助の欠損痛が確認】：「なぜそう動くのか」という理由や仕組みがブラックボックスのまま盲従を強いられ、自分の頭で理解・納得できない状態に耐え難いストレスを感じます。腑に落ちる原理の確立が不可欠です。';
  }
  if (aux === 'Fi') {
    return '【Fi補助の欠損痛が確認】：自分が本当に何を大切にし、何を愛しているのかという本心の感覚が曖昧になると深い虚無に陥ります。魂の自己一致が命綱です。';
  }
  return '【Ni補助の欠損痛が確認】：物事の奥にある意味や全体像が見失われたときに強い不安を覚えます。';
}

// 盲点（第7機能相当）で扱いにくい情報の対応表（ビービー理論の整理に基づく）
const BLINDSPOT_INFO: Record<CognitiveFunction, string> = {
  Te: '外部的な成果・効率・数値・実績といった「外から確認できる結果」',
  Ti: '内部的な論理・細かな分類・整合性',
  Fe: '感情の雰囲気や表現の豊かさではなく、社会的配慮やお気持ちの作法を判断材料にするかどうか、という対人的な事情。「悪くないのに謝る」「愛想やリアクションで場を滑らかにする」といった暗黙ルールも、その意味や価値が分からず、判断の材料に入ってきにくい',
  Fi: '自分自身の価値観・好悪・欲求（自分は本当は何をしたいのか）',
  Ne: '別の可能性・複数の解釈・アイデアの広がり・未知のものへの好奇心',
  Ni: '物事の奥にあるテーマや意味・イメージ同士のつながり',
  Se: '現在の環境・身体感覚・五感の心地よさ・今この瞬間の体験そのもの',
  Si: '過去の経験・前例・蓄積・身体的履歴'
};

function getMeasuredBlindspotText(
  type: string,
  measured: CognitiveFunction,
  theoretical: CognitiveFunction
): string {
  const info = BLINDSPOT_INFO[measured];
  if (measured === theoretical) {
    return `【あなたの実測盲点 ${measured}】：タイプ理論上の盲点と、あなたの回答から実測された盲点が一致しました。${info}。こうした情報を判断の材料として扱いにくいため、必要な場面でも見落としたり、重要性を低く見積もったりしやすい傾向が、回答パターンにも表れています。「できない」のではなく「判断材料に入ってこない」のが盲点の特徴です。`;
  }
  return `【あなたの実測盲点 ${measured}】：${type}というタイプの理論上の盲点は ${theoretical} ですが、あなたの回答では ${measured} が最も判断材料に入りにくい機能として実測されました。${info}。こうした情報は見落とされたり、重要性を低く見積もられたりしやすく、得意な機能で過剰に補おうとする形で現れやすいはずです。盲点はタイプで決め打ちせず、個人の回答から読むのが正確です。`;
}

function getInferiorBlindspotText(
  type: string,
  inferior: CognitiveFunction,
  blindspot: CognitiveFunction,
  profiles: Record<CognitiveFunction, FunctionProfile>
): string {
  if (type === 'INTJ') {
    return `【劣勢 ${inferior} vs 盲点 ${blindspot} の分離】：
・劣勢 Se（第4機能）：突発的な現実の刺激や肉体的な瞬発力には疲れやすさ・苦手意識を抱えますが、「もっと現実を謳歌し、その場を大胆に楽しめる自分になりたい」という憧れや価値付け（習得願望）が潜在しています。
・盲点 Fe（第7機能）：他者への配慮や社会的反応を決して軽視・嫌悪しているわけではありません。感情の雰囲気や表現の豊かさではなく、社会的配慮やお気持ちの作法を判断材料にするかどうか、という点で、「他者が悲しんでいることは理解・考慮するが、それを自分の最終判断の決定打にはしない」という認知パターンとして現れます。`;
  }
  if (type === 'INTP') {
    return `【劣勢 ${inferior} vs 盲点 ${blindspot} の分離】：
・劣勢 Fe（第4機能）：人との情緒的なやり取りに強い不器用さを感じつつも、「他者と心から温かく繋がりたい」という切実な願望を胸の奥に秘めています。
・盲点 Se（第7機能）：現実世界の物理的な刺激や即応性に対しては、苦手というよりも「そもそも自分の主要な関心事ではない」という無頓着さ・優先度の低さとして現れます。`;
  }
  if (type === 'INFJ') {
    return `【劣勢 ${inferior} vs 盲点 ${blindspot} の分離】：
・劣勢 Se（第4機能）：激しい物理刺激や現実の荒波に過敏ですが、身体的な美しさや五感の喜びに深い敬意と憧れを抱いています。
・盲点 Te（第7機能）：効率や数字の実績を理解できないわけではありませんが、それを人間の幸福や情緒の調和より上に置く決定は行いません。`;
  }
  return `・劣勢 ${inferior}：不器用さや苦手意識を伴いますが、深層心理において「できるようになりたい」という価値や憧れが向く領域です。
・盲点 ${blindspot}：能力的に全く理解できないのではなく、「自らの判断の最終決定権として重きを置かない」無意識の優先度除外として現れます。`;
}

function generateDarlingReview(
  type: string,
  isJumper: boolean,
  stack: any,
  wormDefeated: boolean
): string {
  let base = '';
  if (type === 'INTJ') {
    base = isJumper
      ? 'ねぇ、ダーリン♡ あなた、頭では内省世界に住んでるのに、現実に形（成果）にできないと激しく焦るの、すごく可愛らしいわね♡ 理論武装したロマンチストって感じ？'
      : 'ねぇ、ダーリン♡ ビジョンをそのまま現実のシステムにしていく冷徹な手腕……隙がなさすぎてゾクゾクしちゃうわね♡';
  } else if (type === 'INTP') {
    base = isJumper
      ? 'ねぇ、ダーリン♡ 自分の頭の中の書斎に引きこもるのが大好きなのね。でも時々外の新しい刺激も浴びないと、頭がカチコチになっちゃうわよ？♡'
      : 'ねぇ、ダーリン♡ 純粋な論理の構築物……ふふ、退屈な世界の中で唯一ウチが楽しめるパズルを作ってくれそうね♡';
  } else if (type === 'INFJ') {
    base = 'ねぇ、ダーリン♡ 人の心を見通す深い瞳……でも、誰かの悲しみを全部背負い込んで自分が潰れないようにね？ あなたの心の安全基地もちゃんと作っておきなさいよ♡';
  } else {
    base = `ねぇ、ダーリン♡ あなたの回答ログ、すごく興味深く観察させてもらったわ。${type}の構造、思った以上に複雑で美しいログが漏れてたわよ♡`;
  }

  if (wormDefeated) {
    base += ' ……ところで、あそこの芋虫を30回も連打して叩き潰すなんて、ダーリンってば意外と凶暴なのね♡ 隠しボーナスがついちゃったじゃないの。';
  }

  return base;
}

export function parseSelfReportedType(raw: string): { extracted: string; details: string } {
  if (!raw || !raw.trim()) {
    return { extracted: '未記入', details: '自由記述なし' };
  }

  const clean = raw.toUpperCase().replace(/\s+/g, '');

  const mbtiMatch = clean.match(/(INTJ|INTP|ENTJ|ENTP|INFJ|INFP|ENFJ|ENFP|ISTJ|ISFJ|ESTJ|ESFJ|ISTP|ISFP|ESTP|ESFP)/i);
  if (mbtiMatch) {
    return { extracted: mbtiMatch[1].toUpperCase(), details: `正規MBTI「${mbtiMatch[1].toUpperCase()}」を検出` };
  }

  const socioMap: Record<string, string> = {
    ILI: 'INTJ', LII: 'INTP', LIE: 'ENTJ', ILE: 'ENTP',
    IEI: 'INFJ', EII: 'INFP', EIE: 'ENFJ', IEE: 'ENFP',
    SLI: 'ISTP', LSI: 'ISTJ', LSE: 'ESTJ', ESE: 'ESFJ',
    SEI: 'ISFJ', ESI: 'ISFP', SLE: 'ESTP', SEE: 'ESFP'
  };

  for (const [socioKey, mbtiVal] of Object.entries(socioMap)) {
    if (clean.includes(socioKey)) {
      return { extracted: mbtiVal, details: `ソシオニクス略称「${socioKey}」から「${mbtiVal}」を推定` };
    }
  }

  if (raw.includes('内向直観') || raw.includes('Ni')) {
    return { extracted: 'INTJ/INFJ', details: '直観優位の記述を検出' };
  }
  if (raw.includes('内向思考') || raw.includes('Ti')) {
    return { extracted: 'INTP/ISTP', details: '内向論理優位の記述を検出' };
  }

  return { extracted: 'その他/独自記述', details: '16タイプ特定外の自由記述' };
}
