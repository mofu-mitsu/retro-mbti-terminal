// 最終ステップ「思いっきりリアクションしてみて」の自由文を分類する。
// 絵文字が多い＝Feとは決めつけない（LSEの定型スタンプ等も多い）。キーワードと雰囲気で読む。
export interface ReactionAnalysis {
  optionId: string; // Q27の選択肢ID (A-F)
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
  // ノリ全開（絵文字・勢い）。ただしFe確定とはしない
  if (emojiCount >= 3 || exclCount >= 3) {
    tags.push('high-energy');
    return { optionId: 'A', tags };
  }
  // 質問で返す（深掘り型）
  if (questionCount >= 1 && length >= 15) {
    tags.push('questioning');
    return { optionId: 'D', tags };
  }
  // 共感ワード
  if (/かわいい|すごい|素敵|いいな|嬉しい|よかった|おめでとう|最高|大好き|楽しみ/.test(text)) {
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
  tags.push('default-warm');
  return { optionId: 'F', tags };
}
