// 最終ステップ「思いっきりリアクションしてみて」の自由文を分類する。
// 絵文字が多い＝Feとは決めつけない（LSEの定型スタンプ等も多い）。キーワードと雰囲気で読む。
// 深掘り・長文分析はINTJも普通にやるので、Ne/Tiだけに寄せない配点にしている。
export interface ReactionAnalysis {
  optionId: string; // Q27の選択肢ID (A-J)
  tags: string[];
}

export function analyzeReaction(raw: string): ReactionAnalysis {
  const text = raw.trim();
  const tags: string[] = [];

  const emojiMatches = text.match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu) || [];
  const emojiCount = emojiMatches.length;
  const exclCount = (text.match(/[！!]/g) || []).length;
  const questionCount = (text.match(/[？?]/g) || []).length;
  const length = text.length;

  if (emojiCount > 0) tags.push(`emoji:${emojiCount}`);
  if (exclCount > 0) tags.push(`excl:${exclCount}`);
  tags.push(`len:${length}`);

  // 刺さる率直ワード（キモ等）はSe/Te寄りのサインとして最優先で拾う
  if (/キモ|うざ|ウザ|だる|めんど/.test(text)) {
    tags.push('blunt-words');
    return { optionId: 'C', tags };
  }
  // 本音・建前・裏の意図を見抜こうとする
  if (/お世辞|社交辞令|リップサービス|営業トーク|本音|建前|本心|裏が|裏の|本当は/.test(text)) {
    tags.push('intent-reading');
    return { optionId: 'G', tags };
  }
  // 反論・矛盾の指摘
  if (/矛盾|前提が|前提から|根拠|証拠|おかしくない|おかしい|間違って|違うと思う|筋が通ら|成立し/.test(text)) {
    tags.push('contradiction-pointing');
    return { optionId: 'H', tags };
  }
  // ノリ全開（絵文字・勢い）。ただしFe確定とはしない
  if (emojiCount >= 3 || exclCount >= 3 || exclCount + questionCount >= 3 || /ｗｗ|ww/i.test(text)) {
    tags.push('high-energy');
    return { optionId: 'A', tags };
  }
  // 自分の感情を言語化する（自分の気持ち＋感情語）
  if (
    /(私は|自分は|あたしは|俺は|僕は|わたしは)/.test(text) &&
    /嬉しい|悲しい|寂しい|不安|恥ずかしい|ドキドキ|ワクワク|好き|嫌い|怖い|楽しい/.test(text)
  ) {
    tags.push('self-feeling-verbalized');
    return { optionId: 'I', tags };
  }
  // 質問で返す（深掘り型）
  if (questionCount >= 1 && length >= 15) {
    tags.push('questioning');
    return { optionId: 'D', tags };
  }
  // 共感ワード（相手の感情への寄り添い）
  if (/かわいい|すごい|素敵|いいな|嬉しい|よかった|おめでとう|最高|大好き|楽しみ|つらかった|大変だった|わかる/.test(text)) {
    tags.push('empathic-words');
    return { optionId: 'F', tags };
  }
  // 長文・分析型
  if (length >= 60) {
    tags.push('long-analytical');
    return { optionId: 'E', tags };
  }
  // あっさり短文
  if (length <= 12) {
    tags.push('short-flat');
    return { optionId: 'B', tags };
  }
  // どれにも当てはまらない
  tags.push('unclassified');
  return { optionId: 'J', tags };
}
