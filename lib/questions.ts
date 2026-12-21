import { Question} from './types';

// ============================================================
// レトロMBTIターミナル 設問 v2（2026-12-06 全面改訂）
// 設計原則（みつきの理論に基づく）:
// 1. 使用(usage)・価値(value)・欠損痛(painOnLoss)・願望(aspiration)・決定権(decisionPower) を
// 設問単位で分離する。1つの選択肢が複数次元を同時に束ねて加点しない。
// 2. MBTIの心理機能はMBTIの定義で書く。ソシオニクスの機能像を混入させない。
// - Ti =「なぜそう動くのか」を自分の頭で理解し、納得したら完結する思考。
// 体系の整合性・矛盾検出（ソシオTi的な像）はTiの選択肢に入れない。
// ただし「全体の整合・矛盾検出」型の理解欲は、実際にはNi+TeがTiらしく振る舞う
// 模倣であることが多いため、Q13の深掘り（Q13F）で分離して観測する。
// - ソシオ+Ti-p（組織と規則：決まり・手順・秩序を定めて運用・維持する動き）は
// MBTIではTe（外的秩序・基準・運用）＋Si（前例・蓄積・維持）の合成として読む。
// Ti設問を選んだ層の深掘り（Q02F/Q13F/Q26F）で分離し、Ti点を引いてSi/Teへ振る。
// （LSI-DがMBTIではISTJに寄る、というみつきの整理に基づく）
// - Fi = 個人的な好き嫌い・心地よさ。関係性の倫理（ソシオFi）は入れない。
// Q10-GのFi憧れは、ソシオFe動員に寄せすぎず「自分の好きなもの・気持ちが
// よく分からない」実感（Fi劣勢側）で書く。Fi主導（Q03-G）には「自分は自分、
// 他人は他人」という意識と互いの個性・ペースの尊重を入れる（2026-12-21 みつき確定）。
// - Fe = 社会的規範・礼儀・感謝・みんなの気持ち。共感（わかる〜）はFi共鳴と区別する。
// - Te = 外的秩序・公平・客観的評価基準・規律・計画・配置・資源配分・実行（T1/T3/T8を広く含む）。
// 「効率的に機能するか」「事実そのものへの着目」はソシオの外向論理に寄るので、文面の軸にはしない。
// 劣勢はほぼ動員と紐づくため、Q10-FのTe願望は「社会を動かす」等のTe主導の自己像ではなく、
// 実行力＋自分の考えを整理してもらいたい欲求で書く（2026-12-21 みつき確定文面）。
// - Ne = マジカルバナナ式の連想発散。頭に湧いたアイデアを即座に口や体で外に出す
// アウトプット型（多弁・多動・衝動性として観察できる）で測る（2026-12-21 みつき整理）。
// 「可能性が開かれていると嬉しい」受け身側は暗示Neの出方で、主導Neと混同しない
// （Q03F分岐で使用・価値を下げる）。物や人の内面に潜む潜在的可能性を見抜くのは
// ソシオNeの像なので軸にしない。
// - Ni = 無意識のイメージやテーマ、つながりを結びつけて新しい視点に収束すること（幻視）。
// 時間軸・未来予測はMBTIのNiの必須要素ではないので、文面の軸にしない。
// - Se = 今この瞬間を五感で「体験」すること（心地よさ・質感・今の欲求を含む）。
// 手先の器用さ・細かい作業の得意さも、五感と体の感覚で今を扱う力としてSe使用で拾う
// （MBTI SeとソシオSi＝感覚の快適さ・体の感覚の共通部分。2026-12-21 みつき追加指示）。
// 現実へ働きかける意志・支配・衝動性はソシオSeの像なので軸にしない（Myers & Briggs FoundationのSeは Experiencing）。
// Q10-DのSe憧れは五感で謳歌する方向ではなく、Si動員（緊張しやすく感覚を
// 後回し・極端にしがち）と共通する「細部まで見て体の感覚や今の状態に気づき、
// 無理なく整えたい」方向で書く（2026-12-21 みつき確定文面）。
// 無駄の「発見」はTi寄り、「改善・実行」はTe。
// 3. ジャンパー判定は記事「ジャンパー型について語る」の定義に従う:
// 主機能→第三機能の直通があり、かつ補助機能が使えないことへの「痛み」がある場合のみジャンパー。
// 痛みがなければジャンパーではなく別タイプ（例: Fi痛のないNe-TeはENTP寄り）。
// ジャンパー探索は全16タイプ分（内向8ペア＋外向8ペア）を用意する。
// 4. 8機能は対等に扱う。設問文・選択肢に機能名は出さない。
// ============================================================

// Q11の深掘り：自分の盲点（判断材料に入ってこない情報）の直接申告。全選択肢共通。
const PROBE_QUESTION: Question = {
id: 'Q11F',
category: 'aspiration',
categoryLabel: '深掘りインタビュー（自分の盲点）',
title: '逆に、他人が大事にしていても、あなたには「そんなの重要じゃない」と感じて、判断の材料に入ってこないのはどれ？',
description: 'ダーリンちゃんの深掘り：盲点は「できない」ものではなく「判断材料に入ってこない」ものとして観測します。',
options: [
{ id: 'A', label: '物事の奥にある意味やテーマ、全体のパターン。掴みにくいし、今の判断には無関係だと思う', functionImpacts: {}, darlingComment: '見通しは材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Ni' },
{ id: 'B', label: '別の可能性やアイデアの広がり。現実的じゃない思いつきに付き合う気にならない', functionImpacts: {}, darlingComment: '可能性の広がりは材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Ne' },
{ id: 'C', label: '過去の実績や確実な手順、前例。昔のやり方が今に使えるとは限らないと思う', functionImpacts: {}, darlingComment: '実績と前例は材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Si' },
{ id: 'D', label: '目の前の現実の細部や、身体の感覚・心地よさ。即応したり、五感で味わうこと自体に価値を見出せない', functionImpacts: {}, darlingComment: '目の前の現実と体感は材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Se' },
{ id: 'E', label: '仕組みや理屈の細かい整合性。結果が合っていれば、途中の理屈はどうでもいい', functionImpacts: {}, darlingComment: '理屈の整合性は材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Ti' },
{ id: 'F', label: '成果や効率、形に残すこと。数字や結果が全てだとは思えない', functionImpacts: {}, darlingComment: '成果と効率は材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Te' },
{ id: 'G', label: '自分の本心や好き嫌い。感情は判断の材料にならない', functionImpacts: {}, darlingComment: '自分の本心は材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Fi' },
{ id: 'H', label: '周囲への配慮や同調すること、一般的なお気持ちの作法。言ってはいけないことは避けるけど、愛想や、悪くないのに「すみません」と謝るような作法は意味が分からないし、判断の材料にはならない', functionImpacts: {}, darlingComment: '配慮もお気持ちの作法も、材料に入らないのね♡', observationLog: 'BLINDSPOT_SELF: Fe' }
]
};

// Q02の深掘り：「決定の軸」の分離。
// Q02のA（Ti）とB（Te）で迷う層（特にLII）が多いため、決定の瞬間に最後に効くものを聞く。
// Q13Fが「理解の動機（使用）」を分けるのに対し、こちらは「決定権」の所在を分ける。
const DECISION_PROBE_QUESTION: Question = {
id: 'Q02F',
category: 'judgment',
categoryLabel: '深掘りインタビュー（決定の軸）',
title: '決める瞬間、最後に効いてくるのはどれ？',
description: 'ダーリンちゃんの深掘り：判断の決定権がどこにあるかを観測します。',
options: [
{ id: 'A', label: '自分が「なるほど」と腑に落ちること。理由が自分の中で通らないと、決められない', functionImpacts: { Ti: { decisionPower: 3 } }, darlingComment: '自分の腑に落ち具合が最後の決め手なのね♡', observationLog: 'DECISION_PROBE: Inner Conviction (Ti)' },
{ id: 'B', label: '全体として矛盾がなく、前提が正しいこと。「なんかおかしい」という違和感が残ると、決められない', functionImpacts: { Ni: { decisionPower: 2 }, Te: { decisionPower: 1 }, Ti: { decisionPower: -1 } }, darlingComment: '違和感が残ると決められないのね。全体の整合が決め手だ♡', observationLog: 'DECISION_PROBE: Global Coherence (Ni+Te)' },
{ id: 'C', label: '決めたことが現実に実行できて、秩序だって前に進むこと。動かない正しさには意味を感じない', functionImpacts: { Te: { decisionPower: 3 } }, darlingComment: '決めたことが現実に動くかどうかが決め手なのね♡', observationLog: 'DECISION_PROBE: Executable Order (Te)' },
{ id: 'D', label: '自分の心が本当に納得していること。理屈や効率が合っていても、心が違うと言えば決められない', functionImpacts: { Fi: { decisionPower: 3 } }, darlingComment: '最後は心の納得が決め手なのね♡', observationLog: 'DECISION_PROBE: Inner Resonance (Fi)' },
{ id: 'E', label: '決まり・手順・前例として定まっていて、例外や逸脱なく、みんなが同じ基準で運用・維持できること。決まっているのに守られない状態が一番落ち着かない', functionImpacts: { Si: { usage: 2 }, Te: { decisionPower: 2 }, Ti: { decisionPower: -2 } }, darlingComment: '決まりが決まりとして守られて回ることが決め手なのね♡', observationLog: 'DECISION_PROBE: Rules Maintained as Rules (Si+Te, +Ti-p surface)' }
]
};


// Q16の深掘り：感情を「起爆剤」と捉える人（主にSF型）の内訳。
// 気持ちそのものが価値で嘘がつけないFi型か、勢いと場の盛り上がりのSe/Fe型か、
// 燃えたらすぐ結果に移すSe/Te型かを分ける。
const EMOTION_PROBE_QUESTION: Question = {
id: 'Q16F',
category: 'judgment',
categoryLabel: '深掘りインタビュー（感情の起爆剤）',
title: 'その「起爆剤」、中身はどっちに近い？',
description: 'ダーリンちゃんの深掘り：感情が行動を起こすときの質を観測します。',
options: [
{ id: 'A', label: '好き・嫌い・やりたいという気持ちそのものが行動の理由。その気持ちに嘘をつくくらいなら、動かない方がいい', functionImpacts: { Fi: { usage: 2, decisionPower: 2 } }, darlingComment: '気持ちに嘘がつけないのが起爆条件なのね♡', observationLog: 'EMOTION_PROBE: Feeling as Truth (Fi)' },
{ id: 'B', label: '気持ちが高ぶった瞬間の勢いが大事。あと先を考えずに飛び込むからこそ場が動くし、自分も生きてる実感がある', functionImpacts: { Se: { usage: 2 }, Fe: { usage: 1 } }, darlingComment: '勢いとその場の熱が起爆剤なのね♡', observationLog: 'EMOTION_PROBE: Momentum and Heat (Se/Fe)' },
{ id: 'C', label: '感情は一瞬の燃料。燃えたらすぐ行動に移して結果を見て、次を考える。引きずらない', functionImpacts: { Se: { usage: 2 }, Te: { usage: 1 } }, darlingComment: '燃えたら即、結果に変えるタイプね♡', observationLog: 'EMOTION_PROBE: Fuel to Result (Se/Te)' }
]
};

// Q25の深掘り：「今の欲求」の優先度。
// ISFPのSeは刹那的な形で現れる：「今欲しい・今食べたい」という今この瞬間の
// 欲求や心地よさが、後先の計画に勝ってしまう動きを直接観測する。
// （ながれぼしさんのISFP×IEI論：Fi-Seは「今その瞬間の内面的充足」を体験で満たす）
const SENSATION_PROBE_QUESTION: Question = {
id: 'Q25F',
category: 'perception',
categoryLabel: '深掘りインタビュー（今の欲求）',
title: '美味しそうなものや、素敵なものを見つけたとき。あなたに近いのはどれ？',
description: 'ダーリンちゃんの深掘り：「今この瞬間」の欲求と、後先の計画の力関係を観測します。',
options: [
{ id: 'A', label: '後先や予算を深く考えず、「今欲しい・今食べたい・今やりたい」が勝ってしまうことが多い', functionImpacts: { Se: { usage: 3 } }, darlingComment: '「今」が勝っちゃうのね。刹那の正直さだわ♡', observationLog: 'PRESENT_DESIRE: Immediate Want Wins (Se)' },
{ id: 'B', label: '今の心地よさは大事だけど、慣れた手順や安定を崩してまでは動かない。まず落ち着ける形を整える', functionImpacts: { Si: { usage: 2 } }, darlingComment: '心地よさは、安定の中で味わいたいのね♡', observationLog: 'PRESENT_DESIRE: Comfort within Stability (Si)' },
{ id: 'C', label: '欲しくなっても、計画・予算・目的と照らして、一度立ち止まることが多い', functionImpacts: { Te: { usage: 2 } }, darlingComment: '欲求より計画が先に立つのね♡', observationLog: 'PRESENT_DESIRE: Checked against Plan (Te)' },
{ id: 'D', label: '物や体験そのものより、頭の中の空想やアイデアで想像している時間の方が楽しい', functionImpacts: { Ne: { usage: 2 }, Ni: { usage: 1 } }, darlingComment: '実物より、想像の中の方が輝くのね♡', observationLog: 'PRESENT_DESIRE: Imagination over Experience (Ne/Ni)' }
]
};


// Q28の深掘り：「正したい」の動機の分離。
// A（理屈が腑に落ちない）を選んだ層の中で、MBTIのTi（自分の納得で完結）と、
// 「全体の整合性・分類の正しさ」を求める動き（LIIの訂正欲。MBTIではTeに読める）を分ける。
// CはQ02F・Q13Fと同じTi模倣（Niの違和感）として扱う。
const CORRECTION_PROBE_QUESTION: Question = {
id: 'Q28F',
category: 'judgment',
categoryLabel: '深掘りインタビュー（訂正の動機）',
title: 'その「正したい」は、どこが引っかかるから？',
description: 'ダーリンちゃんの深掘り：理屈を正したくなる動機の所在を観測します。',
options: [
{ id: 'A', label: '自分が腑に落ちないから。納得できる形にならないと、気持ちが悪い', functionImpacts: { Ti: { usage: 2, decisionPower: 2 } }, darlingComment: '自分の納得が済んでないのが引っかかるのね♡', observationLog: 'CORRECTION_PROBE: Inner Conviction (Ti)' },
{ id: 'B', label: '全体として整合性が取れていないことや、間違ったものが同じ分類に入っているのが許せないから。正しく整理されていないとダメ', functionImpacts: { Te: { usage: 3 } }, darlingComment: '全体の整理と仕分けの正しさが気になるのね♡', observationLog: 'CORRECTION_PROBE: Global Order and Classification (Te)' },
{ id: 'C', label: '間違った前提のまま話が進んでいく違和感が、消えないから', functionImpacts: { Ni: { usage: 2 }, Ti: { usage: -1 } }, darlingComment: '前提のズレへの違和感が残るのね♡', observationLog: 'CORRECTION_PROBE: Premise Dissonance (Ni)' }
]
};

// Q13の深掘り：「理解したい」動機の分離。
// MBTIのTi（対象の内側を掘って自分の納得で完結）と、ソシオ−Ti-p的な
// 「全体の整合・矛盾検出」（実態はNiの違和感＋Teの検証＝Tiの模倣）を分ける。
// INTPとLII（MBTIではINTJ）の分離が目的。B・CではQ13本体で付いたTi点を一部打ち消す。
// Ti価値は加点機会が3か所しかなくQ05-E等で天井近くまで跳ねるため、
// 深掘りでTi模倣と分かった場合は使用・決定権だけでなく価値も引く
// （Q13F/Q26F共通。既存回答回帰で全体一致を維持する中程度の幅）。
const TI_PROBE_QUESTION: Question = {
id: 'Q13F',
category: 'jumper_probe',
categoryLabel: '深掘りインタビュー（理解の動機）',
title: 'その「仕組みを理解したい」気持ち、もう少しだけ掘らせて♡ あなたが理由を知りたいのは、どっちの感覚に近い？',
description: 'ダーリンちゃんの深掘り：「理解したい」の中身そのものを観測します。',
options: [
{ id: 'A', label: '対象そのものの内側を掘り下げて、「なぜそう動くのか」を自分の頭で納得したい。納得できれば、外に使わなくても自分の中で完結する', functionImpacts: { Ti: { usage: 3, decisionPower: 2 } }, darlingComment: '対象の内側に潜って、自分の納得で完結するのね♡', observationLog: 'TI_PROBE: Inner Mechanism Comprehension (Ti proper)' },
{ id: 'B', label: '個々の仕組みそのものより、全体の中で矛盾がないか、前提が正しいかが気になる。「なんかおかしい」という違和感が先に来て、後から検証が追いつく感じ', functionImpacts: { Ni: { usage: 3 }, Te: { value: 2 }, Ti: { usage: -2, value: -2 } }, darlingComment: '違和感が先で、検証が後。……ふふ、面白い動き方ね♡', observationLog: 'TI_PROBE: Global Coherence Check (Ni+Te, Ti-like surface)' },
{ id: 'C', label: '理解すること自体が目的ではなく、それを使って現実を改善したり、成果に結びつけられるかが大事', functionImpacts: { Te: { usage: 3, decisionPower: 2 }, Ti: { usage: -1, value: -1 } }, darlingComment: '理解は手段で、ゴールは現実を動かすことなのね♡', observationLog: 'TI_PROBE: Understanding for Application (Te)' },
{ id: 'D', label: '理屈の正しさより、自分の感覚や好き嫌いに合っているか、心が納得するかを確かめたい', functionImpacts: { Fi: { usage: 2, decisionPower: 2 } }, darlingComment: '頭の納得より、心の納得が先なのね♡', observationLog: 'TI_PROBE: Personal Resonance Check (Fi)' },
{ id: 'E', label: '理解したいのは、決まりや手順として整えて、長く運用・維持できる形にするため。例外なく同じ基準で回り続ける状態にできて、はじめて落ち着く', functionImpacts: { Si: { usage: 2 }, Te: { usage: 2, decisionPower: 1 }, Ti: { usage: -2, value: -3 } }, darlingComment: '理解の先に、決まりとして回し続ける形があるのね♡', observationLog: 'TI_PROBE: Understanding to Codify and Maintain (Si+Te, +Ti-p surface)' },
{ id: 'F', label: '理解したいのは、自分が余計に動かなくて済むように仕組み化・自動化するため。省エネで回る形ができれば、あとは放っておきたい', functionImpacts: { Ti: { usage: 2, decisionPower: 1 }, Te: { usage: -1 } }, darlingComment: '動かなくて済む形を作るための理解なのね。省エネの仕組み化だ♡', observationLog: 'TI_PROBE: Understanding for Energy-Saving Systematization (2Te surface, Ti)' }
]
};

// Q26の深掘り：「理屈の筋・矛盾のなさ」の内訳。
// Q26本体にはTe選択肢（B：現実の成果）があるが分岐はなかったため追加。
// MBTIのTi（自分の納得で完結）／−Ti-p的な全体整合（Ni+Te）／
// +Ti-p的な規則・手順の維持（Si+Te）を分ける。
const AXIS_PROBE_QUESTION: Question = {
id: 'Q26F',
category: 'judgment',
categoryLabel: '深掘りインタビュー（理屈の拠り所）',
title: 'その「筋が通っている」って、もう少しだけ掘らせて♡ どっちの感覚に近い？',
description: 'ダーリンちゃんの深掘り：「矛盾がない」を拠り所にする理由そのものを観測します。',
options: [
{ id: 'A', label: '自分の中で腑に落ちて納得できること。理由が自分の頭で通れば、誰かに使わせなくても自分の中で完結する', functionImpacts: { Ti: { usage: 2, decisionPower: 2 } }, darlingComment: '自分の納得で完結するのが拠り所なのね♡', observationLog: 'AXIS_PROBE: Inner Conviction (Ti proper)' },
{ id: 'B', label: '全体の中で矛盾がなく、前提が正しいこと。「なんかおかしい」という違和感が残ると、決められない', functionImpacts: { Ni: { usage: 2 }, Te: { value: 1 }, Ti: { usage: -1, decisionPower: -1, value: -2 } }, darlingComment: '違和感が残ると決められないのね。全体の整合が拠り所だ♡', observationLog: 'AXIS_PROBE: Global Coherence (Ni+Te, Ti-like surface)' },
{ id: 'C', label: '決まり・手順・役割として定まっていて、例外や逸脱なく運用・維持できること。決まっているのに守られない、基準が人によって違う状態が一番落ち着かない', functionImpacts: { Si: { usage: 2 }, Te: { usage: 2, decisionPower: 2 }, Ti: { usage: -2, decisionPower: -2, value: -3 } }, darlingComment: '決まりが守られて回ることが拠り所なのね♡', observationLog: 'AXIS_PROBE: Rules Maintained as Rules (Si+Te, +Ti-p surface)' },
{ id: 'D', label: '筋が通っていること自体より、それで現実にうまくいって成果が出ること', functionImpacts: { Te: { usage: 3, decisionPower: 1 }, Ti: { usage: -1, value: -1 } }, darlingComment: '最後は現実にうまくいくかどうかが拠り所なのね♡', observationLog: 'AXIS_PROBE: Real-World Result (Te)' }
]
};


// Q26の深掘り2：「現実にうまくいくか、成果が出るか」（Te選択肢）の内訳。
// ソシオ2Te的な省エネ効率化（自分が動かなくて済むよう仕組み化する）は
// MBTIではTiに寄るはずだが、現行設問ではTeとして読まれ、ISTP自認が
// ISTJ判定に吸われる原因になっていた（2026-12-15、ISTP自認→ISTJ判定5件中
// Q26-B選択3件）。効率化の動機を分けて、省エネ型はTiへ振り直す。
// 正の加点を正規化の分母に入れると既存回答の判定まで動くため、
// Q05F/Q29と同じくmbtiLogic側で分母（理論最大値）の計算から除外する。
const EFFICIENCY_PROBE_QUESTION: Question = {
id: 'Q26FB',
category: 'judgment',
categoryLabel: '深掘りインタビュー（効率化の動機）',
title: 'その「うまくいく・成果が出る」、もう少しだけ掘らせて♡ 効率化したい理由はどっちに近い？',
description: 'ダーリンちゃんの深掘り：「機能させる」動きの動機そのものを観測します。',
options: [
{ id: 'A', label: '自分が余計に動かなくて済むように、仕組み化・自動化して省エネで回したい。うまく回る形ができれば、あとは放っておきたい', functionImpacts: { Ti: { usage: 3, decisionPower: 2 }, Te: { usage: -2, decisionPower: -1 } }, darlingComment: '動かなくて済む形を作るのが目的ね。省エネの仕組み化だ♡', observationLog: 'EFFICIENCY_PROBE: Energy-Saving Systematization (2Te surface, Ti)' },
{ id: 'B', label: '成果や評価を出して、物事を前に進めたい。結果が形になって、周りにも認められることが大事', functionImpacts: { Te: { usage: 2, decisionPower: 1 } }, darlingComment: '結果を形にして前に進めるのが目的ね♡', observationLog: 'EFFICIENCY_PROBE: Achievement and Progress (Te)' },
{ id: 'C', label: '秩序や公平な基準が保たれて、誰がやっても同じように回る状態にしたい。ルールが乱れているのが落ち着かない', functionImpacts: { Si: { usage: 1 }, Te: { decisionPower: 1 } }, darlingComment: '誰がやっても同じに回る秩序が目的ね♡', observationLog: 'EFFICIENCY_PROBE: Order and Fair Criteria (Si+Te)' },
{ id: 'D', label: '無駄や非効率そのものが気持ち悪い。仕組みとして美しくない・筋が通っていない状態を放置できない', functionImpacts: { Ti: { usage: 2 }, Te: { usage: -1 } }, darlingComment: '無駄そのものへの違和感が動機なのね♡', observationLog: 'EFFICIENCY_PROBE: Waste Aversion (Ti)' }
]
};

// Q05の深掘り：「仕組みを理解し納得できること」に価値を置く理由の分離。
// Q05-EはTi価値+4と跳ね幅が大きいのに深掘りがなく、広く刺さる文面のため
// ESTJ自認やIxTJのD族（+Ti-p層）でも選ばれてTi価値だけ天井近くまで行っていた。
// MBTIのTi（自分の納得で完結）／−Ti-p的な全体整合（Ni+Te）／
// +Ti-p的な規則・秩序の維持（Si+Te）／Te的な成果・応用を分け、
// Ti模倣・変換側ではQ13F/Q26Fと同様にTi価値を引く。
// 正の加点をそのまま正規化の分母に入れると既存回答の判定まで動く
// （試算で自認一致45→42/104に悪化）ため、Q05FはmbtiLogic側で
// 分母（理論最大値）の計算から除外する。
const VALUE_PROBE_QUESTION: Question = {
id: 'Q05F',
category: 'judgment',
categoryLabel: '深掘りインタビュー（理解に置く価値）',
title: 'その「分かった」が大事なの、もう少しだけ掘らせて♡ どっちの感覚に近い？',
description: 'ダーリンちゃんの深掘り：「理解して納得できること」に価値を置く理由そのものを観測します。',
options: [
{ id: 'A', label: '対象そのものの内側を掘り下げて、「なぜそう動くのか」を自分の頭で納得したい。納得できれば、外に使わなくても自分の中で完結する', functionImpacts: { Ti: { usage: 2, decisionPower: 2 } }, darlingComment: '対象の内側に潜って、自分の納得で完結するのね♡', observationLog: 'VALUE_PROBE: Inner Mechanism Comprehension (Ti proper)' },
{ id: 'B', label: '個々の仕組みそのものより、全体の中で矛盾がないか、前提が正しいかが気になる。「なんかおかしい」という違和感が残る状態が一番落ち着かない', functionImpacts: { Ni: { usage: 2 }, Te: { value: 1 }, Ti: { usage: -1, value: -2 } }, darlingComment: '違和感が残る状態が落ち着かないのね。全体の整合が大事だ♡', observationLog: 'VALUE_PROBE: Global Coherence Check (Ni+Te, Ti-like surface)' },
{ id: 'C', label: '理解したいのは、決まりや手順として整えて、例外なく同じ基準で運用・維持できる形にするため。基準が人によって違う状態が一番落ち着かない', functionImpacts: { Si: { usage: 2 }, Te: { usage: 2, decisionPower: 1 }, Ti: { usage: -1, value: -3 } }, darlingComment: '理解の先に、決まりとして回し続ける形があるのね♡', observationLog: 'VALUE_PROBE: Understanding to Codify and Maintain (Si+Te, +Ti-p surface)' },
{ id: 'D', label: '理解すること自体が目的ではなく、それを使って現実を改善したり、成果に結びつけられるかが大事', functionImpacts: { Te: { usage: 2, decisionPower: 1 }, Ti: { value: -1 } }, darlingComment: '理解は手段で、ゴールは現実を動かすことなのね♡', observationLog: 'VALUE_PROBE: Understanding for Application (Te)' }
]
};

// Q29系：主機能と補助機能が入れ替わるペア（INTJ⇔ENTJ等）が僅差で
// 拮抗した時だけ出す、E/I拮抗の追加質問。
// 「どっちが主か」を直接聞くのではなく、両方がぶつかった時に
// どっちを捨てるかを聞く。自認に寄せる質問にはしないため、
// 出題条件は判定スコアの拮抗のみ（mbtiLogic.getAxisConflictQuestion）。
// 正の加点を正規化の分母に入れると既存回答の判定まで動くため、
// Q05Fと同じくmbtiLogic側で分母（理論最大値）の計算から除外する。
function axisConflictQuestion(
  id: string,
  aFn: 'Ni' | 'Ne' | 'Si' | 'Se' | 'Ti' | 'Te' | 'Fi' | 'Fe',
  aLabel: string,
  bFn: 'Ni' | 'Ne' | 'Si' | 'Se' | 'Ti' | 'Te' | 'Fi' | 'Fe',
  bLabel: string
): Question {
  return {
    id,
    category: 'judgment',
    categoryLabel: '深掘りインタビュー（ぶつかった時の優先順位）',
    title: '最後にひとつだけ♡ 両方がぶつかった時、どっちを優先する？',
    description: 'ダーリンちゃんの深掘り：主導権がどこに置かれているかを観測します。',
    options: [
      {
        id: 'A',
        label: aLabel,
        functionImpacts: { [aFn]: { usage: 2, decisionPower: 3 }, [bFn]: { usage: -1 } },
        darlingComment: 'そっちを捨てられないのね♡',
        observationLog: `AXIS_CONFLICT: ${aFn} over ${bFn}`,
      },
      {
        id: 'B',
        label: bLabel,
        functionImpacts: { [bFn]: { usage: 2, decisionPower: 3 }, [aFn]: { usage: -1 } },
        darlingComment: 'そっちを優先するのね♡',
        observationLog: `AXIS_CONFLICT: ${bFn} over ${aFn}`,
      },
    ],
  };
}

export const AXIS_CONFLICT_QUESTIONS: Record<string, Question> = {
  'Ni-Te': axisConflictQuestion(
    'Q29NiTe', 'Ni',
    '見通しは正しいと確信しているけど、効率が悪くて遠回りな方法を選ぶ',
    'Te',
    '効率はいいけど、自分の見通しとは少しずれる方法を選ぶ'
  ),
  'Ni-Fe': axisConflictQuestion(
    'Q29NiFe', 'Ni',
    '物事の意味や全体像の読みを優先して、場の空気は多少悪くなっても構わない',
    'Fe',
    '場の調和や人の気持ちを優先して、自分の読みは引っ込める'
  ),
  'Ti-Ne': axisConflictQuestion(
    'Q29TiNe', 'Ti',
    '可能性を広げる前に、まず仕組みや筋道を自分の頭で納得できる形に固める',
    'Ne',
    '筋道が固まり切らなくても、まず可能性や切り口を広げて試す'
  ),
  'Fi-Ne': axisConflictQuestion(
    'Q29FiNe', 'Fi',
    '新しい可能性より、自分の本心や大切にしたい価値に合っているかを優先する',
    'Ne',
    '本心が固まり切らなくても、新しい可能性や出会いに飛び込んでみる'
  ),
  'Si-Te': axisConflictQuestion(
    'Q29SiTe', 'Si',
    '効率が多少悪くても、慣れた手順と日常の安定を崩さない方を選ぶ',
    'Te',
    '慣れた手順を崩してでも、効率や成果が出る方法に組み替える'
  ),
  'Si-Fe': axisConflictQuestion(
    'Q29SiFe', 'Si',
    '場の空気が多少悪くなっても、日常の手順と安定した形を守る',
    'Fe',
    '日常の手順を崩してでも、場の調和や人の気持ちを優先する'
  ),
  'Ti-Se': axisConflictQuestion(
    'Q29TiSe', 'Ti',
    '現場が止まっても、仕組みを自分の頭で納得できるまで掘り下げる',
    'Se',
    '納得し切れなくても、現場の手応えを見ながらまず動く'
  ),
  'Fi-Se': axisConflictQuestion(
    'Q29FiSe', 'Fi',
    '今の体験や刺激より、自分の本心や美意識に合っているかを優先する',
    'Se',
    '本心が固まり切らなくても、今この瞬間の体験や刺激に飛び込む'
  ),
};

// Q22で提示する「封じられた様子」の描写（Q04と同じ平易な文面。機能名は出さない）
export const PAIN_STATE_DESCRIPTIONS: Record<string, string> = {
  Ni: 'バラバラな情報の奥にあるパターンや意味は感じ取れるのに、それをひとつの見通しとして掴み切れず、暗闇で足踏みしてしまうこと',
  Ne: '未知のものへの好奇心やアイデアは次々に湧くのに、現実の選択肢が閉ざされていて、広げていけないこと',
  Si: '慣れた手順や蓄えた経験はあるのに、安心できる日常の基盤が崩れて、保てなくなってしまうこと',
  Se: '見て・触れて・味わう感覚はあるのに、今この瞬間の現実を体験として味わい切れないこと',
  Ti: '理由や仕組みを考える力はあるのに、「そういう決まりだから」と、理解する機会そのものを封じられてしまうこと',
  Te: '計画や段取りは頭の中でできているのに、現実の方が散らかったままで、なかなか形にしていけないこと',
  Fi: '好き嫌いの感覚は確かにあるのに、自分の本心が何なのかだけが掴めなくなってしまうこと',
  Fe: '人の気持ちや配慮の作法は分かるのに、周囲と心を通わせることができず、和の輪から外れてしまうこと',
};

export const QUESTIONS: Question[] = [
// ==========================================
//
// ==========================================
{
id: 'Q01',
category: 'perception',
categoryLabel: '知覚スタイル（使用）',
title: '新しい問題や未知の状況に直面したとき、あなたの意識が最も自然に向かう先は？',
description: '日常で無意識に情報をインプットする際の基本傾向を観測します。',
options: [
{
id: 'A',
label: '散らばった情報の奥にある「ひとつの本質」や、出来事に共通するパターンを直感的に見抜き、ひとつに絞り込む',
subLabel: '目に見えない共通パターンや物事の核心にピントが合う',
functionImpacts: { Ni: { usage: 3}},
darlingComment: '点と点をつなげて本質を見抜くタイプね。バラバラな出来事の奥にあるパターンが読めちゃうのね♡',
observationLog: 'PERCEPTION_VECTOR: Convergence & Pattern Insight'
},
{
id: 'B',
label: '目の前の物事や出来事から、連想が次々に飛んで「こんな可能性もある」「別の切り口ならどうか」とつい口に出して広げてしまう',
subLabel: 'マジカルバナナ式に自分から連想を飛ばし、話や考えを次々に広げていく',
functionImpacts: { Ne: { usage: 3}},
darlingComment: '可能性を広げまくるタイプね。頭の中がアイデアで忙しそう♡',
observationLog: 'PERCEPTION_VECTOR: Divergence & Novel Possibilities'
},
{
id: 'C',
label: '過去の実績や確かな手順・蓄積された事実と照らし合わせ、細部の安全性を検証する',
subLabel: '前例や確実なデータ、身体の落ち着く安心感を重んじる',
functionImpacts: { Si: { usage: 3}},
darlingComment: '確実な足場がないと落ち着かない感じ？堅実で頼もしいわぁ♡',
observationLog: 'PERCEPTION_VECTOR: Verification & Practical Memory'
},
{
id: 'D',
label: '今目の前にある現実を、五感で直接体験する。見て・触れて・味わって、その場の感覚の中に身を置く',
subLabel: '頭で考え込むより、まず体験してみる。五感の心地よさや質感の良し悪し、手先の感覚にも敏感',
functionImpacts: { Se: { usage: 3}},
darlingComment: 'リアルタイムで生きる肉体派？頭より先に身体が動くのね♡',
observationLog: 'PERCEPTION_VECTOR: Immediate Action & Direct Physical Touch'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q02',
category: 'judgment',
categoryLabel: '判断基準（決定権）',
title: '物事の正しさや方針を決めるとき、あなたが最終的に頼りにする基準は？',
description: '自分の内なる判断軸がどこに置かれているかを観測します。',
options: [
{
id: 'A',
label: '「なぜそう動くのか」という仕組みを自分の頭で分解し、自分自身が「なるほど」と腑に落ちて納得できるか',
subLabel: '理由が分かるまで気持ち悪く、納得したら自分の中で静かに完結する',
functionImpacts: { Ti: { decisionPower: 3}},
darlingComment: '自分の頭で仕組みを噛み砕いて納得したいのね。理由が分からないとモヤモヤするタイプ？♡',
observationLog: 'JUDGMENT_AXIS: Internal Comprehension & Mechanism Curiosity'
},
{
id: 'B',
label: '客観的な評価基準や公平なルールに沿って、計画や配置を整え、目標に向けて物事を前に進められるか',
subLabel: '乱雑な状態を秩序ある状態に導き、決めたことを実行して現実を動かす',
functionImpacts: { Te: { decisionPower: 3}},
darlingComment: '公平な基準と秩序、そして現実を動かす実行力……無駄がなくて潔いわね♡',
observationLog: 'JUDGMENT_AXIS: Objective Criteria & Pragmatic Order'
},
{
id: 'C',
label: '自分自身の心が本当にそれを大切にしたいか、感性や好悪に照らして嘘がないか',
subLabel: '世間の規範や理屈ではなく、「自分の心がどう感じるか」を純粋に信じる',
functionImpacts: { Fi: { decisionPower: 3}},
darlingComment: '他人の物差しなんて関係ない、自分の好き嫌いと心の温度が絶対ってことね♡',
observationLog: 'JUDGMENT_AXIS: Deep Personal Authenticity & Value'
},
{
id: 'D',
label: '周囲との協調性や礼儀・感謝の気持ちなど、社会的な配慮と場の和が保たれているか',
subLabel: '「人としてどう見られるか」「みんなが納得して円滑に付き合えるか」を重んじる',
functionImpacts: { Fe: { decisionPower: 3}},
darlingComment: '人との付き合い方や場の空気を大切にするのね……礼儀や和を重んじるタイプ？♡',
observationLog: 'JUDGMENT_AXIS: Social Norms, Reciprocity & Group Harmony'
}
],
followUps: {
A: DECISION_PROBE_QUESTION
}
},

// ==========================================
//
// ==========================================
{
id: 'Q03',
category: 'perception',
categoryLabel: '得意領域（8択・使用）',
title: '次のうち、あなたが「特に意識せずとも最も自然にやってしまうこと」はどれですか？',
description: '8つの心理機能を対等に並べた網羅的な選択です。最も自分にしっくりくるものを1つ選んでください。',
options: [
{
id: 'A',
label: 'バラバラな情報の中に共通するパターンや本質を見抜き、ひとつの見通しへ収束させること',
functionImpacts: { Ni: { usage: 4}},
darlingComment: 'バラバラなイメージを結びつけて、新しい見え方に辿り着く直感ね♡',
observationLog: 'PRIMARY_TALENT: Holistic Intuition & Future Sight'
},
{
id: 'B',
label: '既存の枠にとらわれず、連想が次々に飛んで「新しいアイデアや斬新な組み合わせ」が湧き、つい口や体で外に出して広げてしまうこと',
functionImpacts: { Ne: { usage: 4}},
darlingComment: 'ひらめきの泉ね。退屈知らずの脳みそだわ♡',
observationLog: 'PRIMARY_TALENT: Idea Generation & Brainstorming'
},
{
id: 'C',
label: '強く印象に残った過去の出来事は、いつ・どこで・何があったかまで細部まで覚えていて、その経験や実績をもとに手順やデータを几帳面に整えて安全を守ること',
functionImpacts: { Si: { usage: 4}},
darlingComment: '着実な積み重ね。あなたのいるチームは安心安全ね♡',
observationLog: 'PRIMARY_TALENT: Methodical Stability & Experience'
},
{
id: 'D',
label: '周囲の物理的変化や、五感の心地よさ・質感を敏感に感じ取り、今この瞬間の体験そのものを味わうこと。手先が器用で、細かい作業や手触りの調整が得意な方だ',
functionImpacts: { Se: { usage: 4}},
darlingComment: '現場の瞬発力！頭で考える前に動けるの、羨ましいわ♡',
observationLog: 'PRIMARY_TALENT: Real-time Agility & Sensory Engagement'
},
{
id: 'E',
label: '「なぜそうなるのか？」と物事の仕組みや裏側の理屈を自分の頭で調べ上げ、納得するまで掘り下げること',
functionImpacts: { Ti: { usage: 4}},
darlingComment: '調べること自体が娯楽なのね。仕組みを解き明かすオタク気質、素敵よ♡',
observationLog: 'PRIMARY_TALENT: Deep Mechanism Inquiry & Self-Comprehension'
},
{
id: 'F',
label: '散らかった状況や情報を整理し、客観的な基準・手順・配置を整えて、物事を滞りなく実行させること',
functionImpacts: { Te: { usage: 4}},
darlingComment: '秩序と実行力のプロフェッショナル。どんな現場もきちんと回してくれそう♡',
observationLog: 'PRIMARY_TALENT: Systematic Execution, Order & Fair Criteria'
},
{
id: 'G',
label: '周囲の空気に流されず、自分の気持ちに正直に、好きなものや心地よいと感じるものを選ぶこと。「自分は自分、他人は他人」という意識が強く、互いの個性やペースを尊重する。',
functionImpacts: { Fi: { usage: 4}},
darlingComment: '自分の気持ちに正直なのね。好きなものを大事にする感じ、素敵よ♡',
observationLog: 'PRIMARY_TALENT: Pure Personal Integrity & Inner Resonance'
},
{
id: 'H',
label: '相手の立場や感謝・礼儀といった人との付き合い方を大切にし、周囲が気持ちよく調和できるよう場を気配ること',
functionImpacts: { Fe: { usage: 4}},
darlingComment: '人間関係の和と礼節を大切にする優しさ。周囲へのアンテナが鋭いのね♡',
observationLog: 'PRIMARY_TALENT: Social Propriety & Interpersonal Facilitation'
}
],
// Ne分岐（2026-12-21 案A）: Q03-Bを選んだ人だけに、アイデアの湧き方を聞く。
// 主導・補助Neは「自分で湧いて外に出る」アウトプット型（マジカルバナナ式の連想発散）。
// 暗示Neは「触れると広がる／閉ざされると開きたくなる」受け身側で、
// ISFP等のスタックにNeが入っていない以上、使用も価値も下げて主導Neに見せない。
// Aは加点なし、B/Cは負の加点のみにすることで、正規化の分母（理論最大値）を
// 変えず、既存回答の判定を動かさない。
// さらにB/C（暗示側）では、mbtiLogic側でNe使用・価値の加点分全体を0.3倍に
// 割り引く（Q01・Q07・Q24・Q25等で積み上がった分も暗示として扱う。
// 2026-12-21 みつき判断：分岐の割引を強める）。
followUps: {
B: {
id: 'Q03F',
category: 'perception',
categoryLabel: '深掘りインタビュー（アイデアの湧き方）',
title: 'そのアイデアの湧き方は、どっちに近いですか？',
description: 'ダーリンちゃんの深掘り：連想が自分から湧いて外に出るのか、外からの刺激で広がるのかを観測します。',
options: [
{
id: 'A',
label: '放っておいても連想が次々に飛んで、つい口に出したり試したりしてしまう。周りが付いてこれないことがある',
subLabel: '自分で湧く・アウトプット型の連想発散',
functionImpacts: {},
darlingComment: '自分から湧いて止まらないのね。本物の発散型だわ♡',
observationLog: 'NE_BRANCH: Self-Generating Output Ne'
},
{
id: 'B',
label: '人の話や新しいものに触れると広がる。自分一人だとそこまで湧かない',
subLabel: '触れると広がる・受け取る側の広がり',
functionImpacts: { Ne: { usage: -3, value: -2 } },
darlingComment: '刺激をもらうと広がるのね。湧くというより、開く感じかしら♡',
observationLog: 'NE_BRANCH: Stimulus-Driven Expansion (suggestive-like)'
},
{
id: 'C',
label: '決めつけられたり選択肢を閉ざされると、開きたくなる。普段から次々に湧くわけではない',
subLabel: '閉ざされると開きたくなる・反発側の広がり',
functionImpacts: { Ne: { usage: -3, value: -2, painOnLoss: 2 } },
darlingComment: '閉ざされると開きたくなるのね。自由を奪われるのが嫌なのね♡',
observationLog: 'NE_BRANCH: Reactance to Closed Options (suggestive-like)'
}
]
}
}
},

// ==========================================
//
// ==========================================
{
id: 'Q04',
category: 'aux_pain',
categoryLabel: '欠損痛テスト（8択・欠損痛）',
title: 'もしあなたの「ある能力」が突然封じられたとしたら、最も強い焦燥感や耐え難い苦痛を覚えるのはどれ？',
description: '普段健全に活かしているからこそ、失ったときに激痛が走る機能（補助機能の候補）を特定します。',
options: [
{
id: 'A',
label: '：バラバラな情報の奥にあるパターンや意味は感じ取れるのに、それをひとつの見通しとして掴み切れず、暗闇で足踏みすること',
functionImpacts: { Ni: { painOnLoss: 4, value: 1}},
darlingComment: '見通しが立たない暗闇は一番の恐怖よね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Vision & Direction'
},
{
id: 'B',
label: '：未知のものへの好奇心やアイデアは次々に湧くのに、現実の選択肢が閉ざされていて、広げていけないこと',
functionImpacts: { Ne: { painOnLoss: 4, value: 1}},
darlingComment: '選択肢がゼロになる息苦しさ、耐えられないわよね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Options & Curiosity'
},
{
id: 'C',
label: '：慣れた手順や蓄えた経験はあるのに、安心できる日常の基盤の方が崩れて保てないこと',
functionImpacts: { Si: { painOnLoss: 4, value: 1}},
darlingComment: '足元の床が抜け落ちるような不安ね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Grounded Stability'
},
{
id: 'D',
label: '：見て・触れて・味わう感覚はあるのに、今この瞬間の現実を体験として味わい切れないこと',
functionImpacts: { Se: { painOnLoss: 4, value: 1}},
darlingComment: '世界を直接味わえなくなる感覚ね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Direct Experience'
},
{
id: 'E',
label: '：理由や仕組みを考える力はあるのに、「そういう決まりだから」と、理解する機会そのものを封じられること',
functionImpacts: { Ti: { painOnLoss: 4, value: 1}},
darlingComment: '理由が分からないまま従わされるモヤモヤ……納得できるまで気持ち悪いわよね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Personal Logical Comprehension'
},
{
id: 'F',
label: '：計画や段取りは頭の中でできているのに、現実の方が散らかったままで、なかなか形にしていけないこと',
functionImpacts: { Te: { painOnLoss: 4, value: 1}},
darlingComment: '実行できず秩序や成果が作れないもどかしさ……一番イライラするやつね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Pragmatic Order & Implementation'
},
{
id: 'G',
label: '：好き嫌いの感覚は確かにあるのに、自分の本心が何なのかだけが掴めなくなること',
functionImpacts: { Fi: { painOnLoss: 4, value: 1}},
darlingComment: '自分の心が空っぽになる虚無感、怖いものね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Core Personal Valuing'
},
{
id: 'H',
label: '：人の気持ちや配慮の作法は分かるのに、周囲と心を通わせることができず、和の輪から外れてしまうこと',
functionImpacts: { Fe: { painOnLoss: 4, value: 1}},
darlingComment: '人との繋がりや温もりのパイプが切れて凍える感覚……切ないわね♡',
observationLog: 'PAIN_VULNERABILITY: Loss of Emotional & Social Connection'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q05',
category: 'judgment',
categoryLabel: '価値づけ（8択・価値）',
title: '次のうち、あなたが「これだけは失いたくない・自分にとって本当に大切だ」と感じるものはどれですか？',
description: '普段使うかどうかではなく、その機能にどれだけ価値を置いているかを観測します。',
options: [
{
id: 'A',
label: '物事の共通パターンや本質を見抜く力。意味のないことに時間を使いたくない',
functionImpacts: { Ni: { value: 4}},
darlingComment: '先を見通す目が宝物なのね♡',
observationLog: 'CORE_VALUE: Vision & Meaning'
},
{
id: 'B',
label: '自分から連想を次々に飛ばして、新しい可能性や選択肢を広げていけること。自由に発想して外に出せる余地',
functionImpacts: { Ne: { value: 4}},
darlingComment: '可能性が開けてること自体が大事なのね♡',
observationLog: 'CORE_VALUE: Open Possibilities'
},
{
id: 'C',
label: '積み重ねてきた経験や、安心できる日常の基盤。確実さと落ち着き',
functionImpacts: { Si: { value: 4}},
darlingComment: '積み重ねと安心感が支えなのね♡',
observationLog: 'CORE_VALUE: Accumulated Stability'
},
{
id: 'D',
label: '今この瞬間を五感で感じ、現実を生きているという実感。体験そのものの豊かさと心地よさ',
functionImpacts: { Se: { value: 4}},
darlingComment: '生きてる実感が何より大事ってことね♡',
observationLog: 'CORE_VALUE: Lived Physical Presence'
},
{
id: 'E',
label: '物事の仕組みを自分の頭で理解し、納得できること。分からないままにしない知性',
functionImpacts: { Ti: { value: 4}},
darlingComment: '「分かった」という感覚が宝物なのね♡',
observationLog: 'CORE_VALUE: Personal Understanding'
},
{
id: 'F',
label: '物事が秩序だって進み、成果として形になること。公平な基準と、計画を立てて実行する力',
functionImpacts: { Te: { value: 4}},
darlingComment: '物事がきちんと回る世界が大事なのね♡',
observationLog: 'CORE_VALUE: Order, Fairness & Results'
},
{
id: 'G',
label: '自分の心が何を好きで何を嫌いかという感覚そのもの。自分に嘘をつかないこと',
functionImpacts: { Fi: { value: 4}},
darlingComment: '自分の心の声が一番の宝物なのね♡',
observationLog: 'CORE_VALUE: Inner Authenticity'
},
{
id: 'H',
label: '人との和やかで円滑な関係。感謝や礼儀が行き交う、気持ちのよい付き合い',
functionImpacts: { Fe: { value: 4}},
darlingComment: '人との和やかな関係が大事なのね♡',
observationLog: 'CORE_VALUE: Harmonious Relationships'
}
],
followUps: {
E: VALUE_PROBE_QUESTION
}
},

// ==========================================
//
// 主機能→第三機能の直通パターン（内向型8タイプ分）。
// 各選択肢は「直通の使用感」＋「補助機能が使えない断絶の痛み」をセットで描く。
// 痛みの記述に共感できない場合は、この設問自体を「ピンとこない」で飛ばしてよい。
// ==========================================
{
id: 'Q06',
category: 'jumper_probe',
categoryLabel: 'ジャンパー探索A（内向きの直通）',
title: '内面の処理のクセについて。次のうち、あなたの「詰まり方」に最も近いものはどれですか？',
description: '内側で完結しやすい処理と、その代わりに生じる「本来できるはずなのにできない」という断絶感を観測します。当てはまらなければ「ピンとこない」で構いません。',
options: [
{
id: 'A',
label: '物事の本質や全体像は鋭く見えるのに、それを人に伝えて調和させる段になると詰まる。「人の気持ちは分かるのに、うまく扱えない」「優しくしたいのに冷たくなる」というズレに苦しむ',
subLabel: '洞察→内面の論理で完結しがち／人との橋渡しが弱い',
functionImpacts: { Ni: { usage: 3}, Ti: { usage: 3}, Fe: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '見えてるのに伝わらないもどかしさね……♡',
observationLog: 'JUMPER_PAIR: Ni-Ti (aux Fe pain)'
},
{
id: 'B',
label: '全体の構想やイメージは頭の中で組み上がっているのに、「自分の心が納得しない」と動けない。正しいと分かっていても“なんか違う”で止まり、現実に実行へ移せないことに強い焦りを感じる',
subLabel: '洞察→自分の好悪・納得で完結しがち／実行への橋渡しが弱い',
functionImpacts: { Ni: { usage: 3}, Fi: { usage: 3}, Te: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '頭では進んでるのに心がブレーキをかけるのね♡',
observationLog: 'JUMPER_PAIR: Ni-Fi (aux Te pain)'
},
{
id: 'C',
label: '仕組みを自分の頭で掘り下げるのは得意だが、過去の経験や確かな蓄積の中だけで思考が回りがち。新しい考えや選択肢が広がらない閉塞感に苦しむ',
subLabel: '論理→過去の蓄積で完結しがち／可能性への橋渡しが弱い',
functionImpacts: { Ti: { usage: 3}, Si: { usage: 3}, Ne: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: 'ずっと同じところを考えてる感覚、あるのね♡',
observationLog: 'JUMPER_PAIR: Ti-Si (aux Ne pain)'
},
{
id: 'D',
label: '仕組みを分解して考えるのは速いのに、頭の中のイメージや先読みに引っ張られて、目の前の現実への対応や身体を動かすことが後回しになる。「考えすぎて動けない」感覚に苦しむ',
subLabel: '論理→内面のイメージで完結しがち／現実への橋渡しが弱い',
functionImpacts: { Ti: { usage: 3}, Ni: { usage: 3}, Se: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '現実より頭の中にいる時間の方が長いタイプね♡',
observationLog: 'JUMPER_PAIR: Ti-Ni (aux Se pain)'
},
{
id: 'E',
label: '自分の心の感覚や大切にしたいものははっきりしているのに、過去の経験の枠から出られず、新しい選択肢や変化が見えなくなる。「変われない」「過去に閉じ込められる」感覚に苦しむ',
subLabel: '心の感覚→過去の蓄積で完結しがち／可能性への橋渡しが弱い',
functionImpacts: { Fi: { usage: 3}, Si: { usage: 3}, Ne: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '大事なものは分かってるのに、視野が狭くなる感じね♡',
observationLog: 'JUMPER_PAIR: Fi-Si (aux Ne pain)'
},
{
id: 'F',
label: '自分の理想や心のイメージは豊かに描けるのに、それを現実の行動や表現に移せない。「理想はあるのに動けない」「内側に閉じていく」感覚に苦しむ',
subLabel: '心の感覚→内面のイメージで完結しがち／現実への橋渡しが弱い',
functionImpacts: { Fi: { usage: 3}, Ni: { usage: 3}, Se: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '表現したいのに身体が追いつかないのね♡',
observationLog: 'JUMPER_PAIR: Fi-Ni (aux Se pain)'
},
{
id: 'G',
label: '経験や実績の蓄積と、自分の心の納得を軸に物事を進めるが、客観的な基準で計画を立てて実行に移す段になると詰まる。「きちんと形にできない」もどかしさに苦しむ',
subLabel: '蓄積→自分の納得で完結しがち／実行への橋渡しが弱い',
functionImpacts: { Si: { usage: 3}, Fi: { usage: 3}, Te: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '丁寧に積み上げたものを形にする所で詰まるのね♡',
observationLog: 'JUMPER_PAIR: Si-Fi (aux Te pain)'
},
{
id: 'H',
label: '経験や手順を踏まえて、自分の頭で筋道を立てて考えるのは得意だが、人との調和や気持ちのやり取りの段になると詰まる。「分かっているのに、うまく伝えられない」ズレに苦しむ',
subLabel: '蓄積→内面の論理で完結しがち／人との橋渡しが弱い',
functionImpacts: { Si: { usage: 3}, Ti: { usage: 3}, Fe: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '手順は完璧なのに、気持ちの受け渡しで詰まるのね♡',
observationLog: 'JUMPER_PAIR: Si-Ti (aux Fe pain)'
}
]
},

// ==========================================
//
// 主機能→第三機能の直通パターン（外向型8タイプ分）。構造はQ06と対。
// ==========================================
{
id: 'Q07',
category: 'jumper_probe',
categoryLabel: 'ジャンパー探索B（外向きの直通）',
title: '外の世界との関わり方のクセについて。次のうち、あなたの「詰まり方」に最も近いものはどれですか？',
description: '外側へ直通しやすい処理と、その代わりに生じる断絶感を観測します。当てはまらなければ「ピンとこない」で構いません。',
options: [
{
id: 'A',
label: 'アイデアは次々に湧いて人とのノリも楽しめるのに、自分の頭で筋道を立てて整理する段で散らかる。「話は面白いのに一貫性がない」「深さが足りない」と言われることに苦しむ',
subLabel: '発想→場のノリで直通しがち／論理の橋渡しが弱い',
functionImpacts: { Ne: { usage: 3}, Fe: { usage: 3}, Ti: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: 'ノリはいいけど中身が散らかる感じね♡',
observationLog: 'JUMPER_PAIR: Ne-Fe (aux Ti pain)'
},
{
id: 'B',
label: '発想も実行力もあるのに、「自分が本当はどうしたいのか」が分からないまま動いてしまう。「これでいいはずなのに、なんかしっくりこない」「自分の気持ちが後から分かる」感覚に苦しむ',
subLabel: '発想→実行で直通しがち／自分の心への橋渡しが弱い',
functionImpacts: { Ne: { usage: 3}, Te: { usage: 3}, Fi: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '動けてるのに、自分が見えない感じね♡',
observationLog: 'JUMPER_PAIR: Ne-Te (aux Fi pain)'
},
{
id: 'C',
label: 'その場の勢いや人とのノリで動くのは得意なのに、立ち止まって仕組みを考えることが後回しになる。「勢いで生きて後で後悔」「浅いと言われる」ことに苦しむ',
subLabel: '現実→場のノリで直通しがち／論理の橋渡しが弱い',
functionImpacts: { Se: { usage: 3}, Fe: { usage: 3}, Ti: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '勢いの代償を後で払うタイプね♡',
observationLog: 'JUMPER_PAIR: Se-Fe (aux Ti pain)'
},
{
id: 'D',
label: '楽しいことや目先の成果には全力で動けるのに、「自分が本当に好きかどうか」が追いつかない。「楽しいはずなのに満たされない」「後から虚無感がくる」ことに苦しむ',
subLabel: '現実→実行で直通しがち／自分の心への橋渡しが弱い',
functionImpacts: { Se: { usage: 3}, Te: { usage: 3}, Fi: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '楽しさはあるのに自分がいない感じ……切ないわね♡',
observationLog: 'JUMPER_PAIR: Se-Te (aux Fi pain)'
},
{
id: 'E',
label: '人との和や新しい刺激には敏感に対応できるのに、日常の継続や安定した積み重ねが続かない。「その場では完璧、でも後で崩れる」「継続できない」ことに苦しむ',
subLabel: '調和→発想で直通しがち／安定への橋渡しが弱い',
functionImpacts: { Fe: { usage: 3}, Ne: { usage: 3}, Si: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: 'その場の対応力と引き換えの不安定さね♡',
observationLog: 'JUMPER_PAIR: Fe-Ne (aux Si pain)'
},
{
id: 'F',
label: '人との関わりやその場の空気を動かすのは得意なのに、物事の奥にある意味や深いビジョンが持てない。「その場はいいけど長期が見えない」「浅く感じる不安」に苦しむ',
subLabel: '調和→現実で直通しがち／洞察への橋渡しが弱い',
functionImpacts: { Fe: { usage: 3}, Se: { usage: 3}, Ni: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '目の前の人には強いのに、先が見えない不安ね♡',
observationLog: 'JUMPER_PAIR: Fe-Se (aux Ni pain)'
},
{
id: 'G',
label: '基準や計画を立てて物事を動かすのは得意なのに、経験の蓄積や細部の確実さが追いつかない。「走りながら考えるので、土台が揺らぐ」感覚に苦しむ',
subLabel: '実行→発想で直通しがち／安定への橋渡しが弱い',
functionImpacts: { Te: { usage: 3}, Ne: { usage: 3}, Si: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '推進力の裏で足場が揺らぐ感じね♡',
observationLog: 'JUMPER_PAIR: Te-Ne (aux Si pain)'
},
{
id: 'H',
label: '目標に向けて現実を動かす力は強いのに、物事の奥にある意味や全体像の読みが浅くなりがち。「突っ走った先で、そもそも何のためだったか分からなくなる」感覚に苦しむ',
subLabel: '実行→現実で直通しがち／洞察への橋渡しが弱い',
functionImpacts: { Te: { usage: 3}, Se: { usage: 3}, Ni: { painOnLoss: 3}},
jumperWeight: 3,
darlingComment: '走る力と引き換えに、地図が薄くなる感じね♡',
observationLog: 'JUMPER_PAIR: Te-Se (aux Ni pain)'
}
],
// Q07-Aの束ね分離（2026-12-21 みつき判断）：AはNe（発想）とFe（人とのノリ）の
// 束ねで、Fe半分で選んでもNe使用+3が丸ごと付いていた。Aを選んだ人だけに
// どちらの半分で選んだかを聞き、片側だけなら相手側の加点を取り消す。
// 負の加点のみなので正規化の分母は変わらず、既存回答の判定は動かない。
followUps: {
A: {
id: 'Q07F',
category: 'jumper_probe',
categoryLabel: '深掘りインタビュー（発想とノリの内訳）',
title: 'その詰まり方、どっちの半分が本命ですか？',
description: 'ダーリンちゃんの深掘り：「アイデアが湧く」と「人とのノリが楽しい」は別の力なので、内訳を観測します。',
options: [
{
id: 'A',
label: '「アイデアが次々に湧く」方。連想が飛んで話が広がるのが本体で、ノリの良さはおまけ',
subLabel: '発想側が本命',
functionImpacts: { Fe: { usage: -2 } },
jumperWeight: -1,
darlingComment: '発想が本体なのね。ノリは付随物か♡',
observationLog: 'Q07_SPLIT: Idea Side Main (Ne kept, Fe discounted)'
},
{
id: 'B',
label: '「人とのノリも楽しめる」方。場の空気や人とのやり取りが本体で、アイデアが次々に湧くわけではない',
subLabel: 'ノリ側が本命',
functionImpacts: { Ne: { usage: -3 } },
jumperWeight: -2,
darlingComment: 'ノリが本体なのね。発想の方は控えめか♡',
observationLog: 'Q07_SPLIT: Rapport Side Main (Fe kept, Ne cancelled)'
},
{
id: 'C',
label: '両方とも本命。アイデアも湧くし、人とのノリも楽しい',
subLabel: '発想とノリの両方',
functionImpacts: {},
darlingComment: '両方本命なのね。それは本物の直通だわ♡',
observationLog: 'Q07_SPLIT: Both Sides Main (Ne-Fe jumper as-is)'
}
]
}
}
},

// ==========================================
//
// ==========================================
{
id: 'Q08',
category: 'jumper_probe',
categoryLabel: '橋渡しの健全性',
title: '「内面で考えたこと・感じたこと」と「外の世界（行動・人・現実）」の行き来について、あなたの感覚に最も近いものは？',
description: '主機能と外界を繋ぐ橋渡し（補助機能の働き）が機能しているかを、タイプを問わず観測します。',
options: [
{
id: 'A',
label: '内面で考えたことは、わりと自然に言葉や行動に移せる。内と外の行き来に大きな詰まりは感じない',
subLabel: '橋渡しは概ね機能している',
functionImpacts: {},
jumperWeight: 0,
darlingComment: '内と外の交通がスムーズなのね♡',
observationLog: 'BRIDGE_STATUS: Functional'
},
{
id: 'B',
label: '内面では完成しているのに、外に出す段階でワンテンポ遅れる・詰まることが多い。「分かっているのに伝えられない／動けない」感覚がある',
subLabel: '内→外の橋渡しに断絶がある',
functionImpacts: {},
jumperWeight: 2,
darlingComment: '内側で完結して、外に出にくい感じね♡',
observationLog: 'BRIDGE_STATUS: Inward Blockage'
},
{
id: 'C',
label: '外の出来事や人の反応には即座に対応できるが、自分の内面の感覚が後からついてくる。「動いた後で自分の気持ちに気づく」ことが多い',
subLabel: '外→内の橋渡しに断絶がある',
functionImpacts: {},
jumperWeight: 2,
darlingComment: '外の速度に内側が追いつかないのね♡',
observationLog: 'BRIDGE_STATUS: Outward Blockage'
},
{
id: 'D',
label: '内面と外面、どちらか一方に極端に偏る感覚はあまりない',
subLabel: '偏りは自覚していない',
functionImpacts: {},
jumperWeight: 0,
darlingComment: '偏りの自覚はないのね♡',
observationLog: 'BRIDGE_STATUS: Neutral'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q09',
category: 'aspiration',
categoryLabel: '感情情報へのスタンス',
title: 'ある計画を実行すると合理的な成果が出る一方で、誰かが個人的に悲しむと分かっている場合、あなたはどう捉えますか？',
description: '感情の受け止め方を観測します。盲点機能は「感情を嫌っている」のではなく「決定打にしない」性質です。',
options: [
{
id: 'A',
label: '相手が悲しむことは重要な事実として理解・考慮するが、それだけで方針決定を曲げることはしない',
subLabel: '感情を認知・配慮はするが、自らの最終決定権は論理や目的側に置く',
functionImpacts: { Fe: { usage: 2}, Ti: { value: 2}, Te: { value: 2}},
darlingComment: '相手の感情は計算に入れるけど、結論は曲げないのね。クールだわ♡',
observationLog: 'FE_PROFILE: Cognized but Not Decision Arbiter'
},
{
id: 'B',
label: '周囲からどう受け止められるかや、人への礼儀・気持ちへの配慮を欠く行為なら、行動自体を見直すべきだと思う',
subLabel: '他者の感情や関係性の規範・周囲への影響を優先軸として扱う',
functionImpacts: { Fe: { usage: 3, decisionPower: 3}},
darlingComment: '周囲への配慮や人の気持ちを重く見るのね。気配りのアンテナが立ってるわ♡',
observationLog: 'FE_PROFILE: Social & Emotional Impact As Primary Consideration'
},
{
id: 'C',
label: 'みんなにどう思われるかよりも、「自分の心に照らして本当に納得できるか」を一番に大切にする',
subLabel: '集団の機嫌や規範よりも、自分自身の純粋な内心の感覚・好悪を貫く',
functionImpacts: { Fi: { usage: 3, decisionPower: 3}},
darlingComment: '自分を偽らない生き方。傷つくことも多そうだけど美しいわ♡',
observationLog: 'FI_PROFILE: Deep Intrinsic Fidelity'
},
{
id: 'D',
label: 'なぜ悲しみが発生するのか、その心理的メカニズムや構造的リスクを冷静に分析する',
subLabel: '感情を事象やログとして客観的に分解する',
functionImpacts: { Ti: { usage: 3}, Te: { usage: 2}},
darlingComment: '感情を現象として観測・分析するのね……ウチと似てるかも♡',
observationLog: 'LOGIC_PROFILE: Emotions Deconstructed Mechanistically'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q10',
category: 'aspiration',
categoryLabel: '習得願望（8択・願望）',
title: '普段はできない・苦手だけど、もし魔法のように「今より自由に使いこなせる力」を一つだけ授かるとしたら、どれに一番強く惹かれますか？',
description: '得意なものではなく、普段できない・苦手なものの中から選んでください。苦手でありながら内心で価値を感じて克服したいと願う機能（劣勢機能）を特定します。',
options: [
{
id: 'A',
label: 'バラバラな物事の共通点やパターンを見抜いて、本質をひとつに掴み取れる力。普段は目の前の情報に引っ張られて全体像が掴みにくいから、奥にある本質を掴めるようになりたい',
functionImpacts: { Ni: { aspiration: 4}},
darlingComment: '先を見通す力への憧れね♡',
observationLog: 'ASPIRATION: Vision & Foresight'
},
{
id: 'B',
label: 'どんな状況でも新しいアイデアや選択肢を次々に生み出せる力。普段は発想が同じところを回りがちだから、もっと自由に広げられるようになりたい',
functionImpacts: { Ne: { aspiration: 4}},
darlingComment: '発想の泉への憧れね♡',
observationLog: 'ASPIRATION: Idea Generation'
},
{
id: 'C',
label: '日々の積み重ねを着実に継続し、生活や仕事の基盤を安定させる力。普段は三日坊主で積み重ねが続かないから、着実に続けられるようになりたい',
functionImpacts: { Si: { aspiration: 4}},
darlingComment: '着実な継続力への憧れね♡',
observationLog: 'ASPIRATION: Steady Accumulation'
},
{
id: 'D',
label: '細部まで見て、体の感覚や今の状態に気づいて、無理なく整えられる力。普段は現実への注意力散漫だから、細かい部分まで気づけるようになりたい',
functionImpacts: { Se: { aspiration: 4}},
darlingComment: '現実のその場に飛び込む力への憧れ……たまには頭を空っぽにして遊びたい？♡',
observationLog: 'ASPIRATION: Real-time Physical Vitality'
},
{
id: 'E',
label: 'どんな仕組みでも自分の頭で分解して理解し、理由を説明できる力。普段は「なんとなく」で済ませてしまいがちだから、ちゃんと理解して説明できるようになりたい',
functionImpacts: { Ti: { aspiration: 4}},
darlingComment: '仕組みを解き明かす力への憧れね♡',
observationLog: 'ASPIRATION: Mechanism Comprehension'
},
{
id: 'F',
label: '自分の考えを整理してもらって、やるべきことを順番に片づけて最後まで終わらせられる力。普段はやり始めても途中で止まってしまうから、筋道を立てて実行できるようになりたい',
functionImpacts: { Te: { aspiration: 4}},
darlingComment: '圧倒的な実行力への憧れ！手に入れたら無敵じゃない？♡',
observationLog: 'ASPIRATION: Decisive Execution Power'
},
{
id: 'G',
label: '自分の好きなものや本当の気持ちがはっきり分かって、感情を素直に感じられる力。普段は好き嫌いや自分の気持ちがよく分からず、後回しにしてしまうから、はっきり感じ取れるようになりたい',
functionImpacts: { Fi: { aspiration: 4}},
darlingComment: '自分の心を感じ取る力への憧れね♡',
observationLog: 'ASPIRATION: Inner Feeling Clarity'
},
{
id: 'H',
label: '礼儀や感謝、配慮の作法が自然にできて、誰とでも円滑に付き合える力。相手からの好意や信頼のサインを受け取って安心できる関係も欲しいけど、普段は人との距離感や作法が分からず不器用だ',
functionImpacts: { Fe: { aspiration: 4}},
darlingComment: '情緒的につながりたい願望……不器用だけど愛されたいってやつね♡',
observationLog: 'ASPIRATION: Interpersonal Warmth'
}
]
},

// ==========================================
//
// 「理解に苦しむ」対象 = 自分の中で価値が低い機能の裏返し。
// 本編は盲点候補と1対1対応しないため加点せず、直後の深掘り（Q11F）で
// 「判断材料に入ってこないもの」を直接申告させる導線として使う。
// 注意：同じ選択肢でも苛立ちの理由が人によって違う（例：Q11-HはINTPなら
// 「自分の頭で考えずに同調すること」へのTi的苛立ち、INTJならお気持ちの
// ルール自体が分からないFe盲点側の苛立ち）。だから本編では理由を聞かず、
// 動機の分離はQ11Fの申告に任せる。Hの文面はFe盲点側に寄せてある。
// 盲点の判定は、回答全体の実測（価値＋決定権の最低値）とQ11Fの申告の2点で行う。
// ==========================================


{
id: 'Q11',
category: 'aspiration',
categoryLabel: '意識の優先順位（盲点候補）',
title: 'あなたが普段「他人の様子」を見ていて、「なぜそんなことを優先するのか理解に苦しむ」と感じやすいのはどれ？',
description: '自分にとって自然と優先順位が下がるものを入口に、次の深掘りで盲点を直接申告してもらいます。',
options: [
{
id: 'A',
label: '目先の事実や手順ばかりにこだわって、物事の意味や全体のパターン・つながりを考えようとしないこと',
subLabel: '長期的な意味や見通しへの関心が薄い',
functionImpacts: {},
darlingComment: '先を見ないことへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Long-term Meaning'
},
{
id: 'B',
label: 'ひとつの解釈ややり方に固執して、「別の見方をしたらどうか」と発想を広げようとしないこと',
subLabel: 'アイデアや解釈の拡張への関心が薄い',
functionImpacts: {},
darlingComment: '可能性を閉ざすことへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for New Possibilities'
},
{
id: 'C',
label: '根拠のない直感や思いつきで動いて、過去の実績や確実な手順を軽んじること',
subLabel: '実績や確実さへの関心が薄い',
functionImpacts: {},
darlingComment: '足場のない飛躍への苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Proven Stability'
},
{
id: 'D',
label: '頭の中で考え込んでばかりで、目の前の現実や身体の感覚を置き去りにすること',
subLabel: '現実の体感や即応への関心が薄い',
functionImpacts: {},
darlingComment: '現実を置き去りにすることへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Immediate Reality'
},
{
id: 'E',
label: '「そういう決まりだから」で済ませて、なぜそう動くのか仕組みを理解しようとしないこと',
subLabel: '仕組みの理解への関心が薄い',
functionImpacts: {},
darlingComment: '考えずに従うことへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Mechanism Understanding'
},
{
id: 'F',
label: '理屈や心の納得ばかりを優先して、現実に成果や形として残すことを軽んじること',
subLabel: '現実の成果や実行への関心が薄い',
functionImpacts: {},
darlingComment: '形にしないことへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Tangible Results'
},
{
id: 'G',
label: '周囲の評価や効率ばかりを気にして、自分の心が本当はどう感じているかを無視すること',
subLabel: '自分の本心への関心が薄い',
functionImpacts: {},
darlingComment: '自分の心を無視することへの苛立ちね♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Inner Feelings'
},
{
id: 'H',
label: 'みんなが「空気を読め」「気持ちを察して」と、感情のルールや周囲の気持ちを大事にしているのを見ても、なぜそれが重要なのか分からず、面倒に感じてしまうこと',
subLabel: '感情のルールや空気への関心が薄く、判断の決定打にしない',
functionImpacts: {},
darlingComment: 'お気持ちのルール、ピンとこないのね。面倒に感じちゃうやつだ♡',
observationLog: 'BLINDSPOT_PROBE: Low Valence for Social Conformity'
}
]
,
followUps: {
A: PROBE_QUESTION, B: PROBE_QUESTION, C: PROBE_QUESTION, D: PROBE_QUESTION,
E: PROBE_QUESTION, F: PROBE_QUESTION, G: PROBE_QUESTION, H: PROBE_QUESTION
}
},

// ==========================================
//
// ==========================================
{
id: 'Q12',
category: 'aux_pain',
categoryLabel: '回復のトリガー（8択）',
title: 'あなたが強い精神的疲労やスランプに陥ったとき、最も急速に元気を取り戻せる特効薬は？',
description: 'どの認知機能を再起動することで自己肯定感と前進エネルギーを取り戻すかを調べます。',
options: [
{
id: 'A',
label: '静かな時間の中で、バラバラだったイメージがつながって、物事の意味がふっと開けること',
functionImpacts: { Ni: { painOnLoss: 2}},
darlingComment: '見通しが開けると息を吹き返すのね♡',
observationLog: 'RECOVERY_TRIGGER: Restored Vision'
},
{
id: 'B',
label: '新しい刺激や面白いアイデアに触れて、「こんな可能性もある」と視界が広がること',
functionImpacts: { Ne: { painOnLoss: 2}},
darlingComment: '新しい風が吹くと元気になるのね♡',
observationLog: 'RECOVERY_TRIGGER: Fresh Possibilities'
},
{
id: 'C',
label: '慣れ親しんだ場所や手順、安心できる日常のリズムを取り戻すこと',
functionImpacts: { Si: { painOnLoss: 2}},
darlingComment: 'いつもの日常が一番の薬なのね♡',
observationLog: 'RECOVERY_TRIGGER: Familiar Grounding'
},
{
id: 'D',
label: '美味しいものを食べる、散歩する、寝るなど、身体的な心地よさに身を委ねること',
functionImpacts: { Se: { painOnLoss: 2}},
darlingComment: '五感を満たして脳を休めるのね。美味しいスイーツ食べたい♡',
observationLog: 'RECOVERY_TRIGGER: Somatosensory Grounding'
},
{
id: 'E',
label: '気になる仕組みや謎を調べ上げて、「そういうことか」と腑に落ちること',
functionImpacts: { Ti: { painOnLoss: 2}},
darlingComment: '腑に落ちた瞬間に回復するタイプね♡',
observationLog: 'RECOVERY_TRIGGER: Comprehension Breakthrough'
},
{
id: 'F',
label: '小さなタスクでもいいから現実に完了させ、目に見える成果や進捗の手応えを取り戻すこと',
functionImpacts: { Te: { painOnLoss: 2}},
darlingComment: '「行動して結果を出す」ことで元気になるのね。頼もしいわ♡',
observationLog: 'RECOVERY_TRIGGER: Tangible Progress Realization'
},
{
id: 'G',
label: '自分の好きなもの・好きな世界に浸り、心が「これが好きだ」と確かめられること',
functionImpacts: { Fi: { painOnLoss: 2}},
darlingComment: '好きなもので心の電池を充電するのね♡',
observationLog: 'RECOVERY_TRIGGER: Personal Resonance Restoration'
},
{
id: 'H',
label: '信頼できる人と本音で語り合い、感情の温もりや通い合いを取り戻すこと',
functionImpacts: { Fe: { painOnLoss: 2}},
darlingComment: '人の温もりで心の電池を充電するのね。あったかいわぁ♡',
observationLog: 'RECOVERY_TRIGGER: Emotional Connection & Warmth'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q13',
category: 'jumper_probe',
categoryLabel: '論理の目的',
title: '「論理や仕組み」に対するあなたの向き合い方で、最も当てはまる実感は？',
options: [
{
id: 'A',
label: '自分なりに仕組みを掘り下げて理解するのも好きだが、最終的には「現実に秩序や成果として結実すること」を大切にしたい',
subLabel: '理論の探求を楽しみつつも、現実的な計画・実行・実用性に確固たる重みがある',
functionImpacts: { Ti: { usage: 2}, Te: { painOnLoss: 3}},
darlingComment: '頭で理解しつつ現実に落とし込む……賢くて実践的ね♡',
observationLog: 'HYBRID_LOGIC: Inquiry Subordinated to Real Order'
},
{
id: 'B',
label: '実用的かどうかは二の次で、「なぜそう動くのか」を自分の頭で調べ上げて納得すること自体が一番の娯楽だ',
subLabel: '仕組みへの純粋な知的好奇心を持ち、自分が理解できたらそれで満足する',
functionImpacts: { Ti: { usage: 4, decisionPower: 3}},
darlingComment: '「役に立たなくても、仕組みが分かったら満足！」ってやつね。ウチも大好きよ♡',
observationLog: 'PURE_INTERNAL_LOGIC: Self-Contained Mechanism Satisfaction'
},
{
id: 'C',
label: '頭の中でこねくり回すより、公平な客観的基準やデータ・順序を整えて、確実に目標を達成する実践力が重要だ',
subLabel: '客観的な評価基準・規律・計画・効率を至高とする',
functionImpacts: { Te: { usage: 4, decisionPower: 3}},
darlingComment: '客観的基準と計画、そして実行。無駄がなくて頼もしいわ♡',
observationLog: 'PURE_EXTERNAL_LOGIC: Objective Order & Execution Focus'
},
{
id: 'D',
label: '理屈や正しさよりも、それが「人としての礼儀や協調性、みんなの笑顔」を支えるかどうかが大切だ',
subLabel: '論理を人間関係の和や社会的規範を支えるための道具として位置づける',
functionImpacts: { Fe: { value: 3, decisionPower: 2}},
darlingComment: '理屈より人との付き合いと和が大事ってことね。心遣いが細やかだわぁ♡',
observationLog: 'FE_SUBORDINATED_LOGIC: Logic in Service of Social Harmony'
}
],
followUps: {
A: TI_PROBE_QUESTION, B: TI_PROBE_QUESTION
}
},

// ==========================================
//
// ==========================================
{
id: 'Q14',
category: 'judgment',
categoryLabel: '仕組みと「無駄」への態度',
title: '日常や仕事の中で「この手順、無駄が多いな」「仕組みがおかしいな」と気づいたとき、あなたはどんな動きをしやすいですか？',
description: '無駄を発見して理解・納得することで満足するか、外的秩序として現実に改善・再構築するかを見分けます。',
options: [
{
id: 'A',
label: '無駄や構造の欠陥にはすぐ気づくが、「なぜこんな仕組みになったのか」を調べて頭の中で納得できたら満足し、実際に直して回るのまでは面倒になりがち',
subLabel: '無駄発見器としては鋭いが、理解した時点で個人的に完結する',
functionImpacts: { Ti: { usage: 4, decisionPower: 3}},
darlingComment: '無駄は見つけるけど「はい、仕組み理解した。満足！」で終わるのね。わかるわぁ♡',
observationLog: 'SYSTEM_RESPONSE: Waste Detection & Self-Contained Understanding'
},
{
id: 'B',
label: '非効率や乱雑な状態を放置できず、基準や手順を整え直して、現実に改善・実行し、成果が出るよう組み替えたくなる',
subLabel: '乱雑な状態を組み替え、実践と成果に結びつける',
functionImpacts: { Te: { usage: 4, painOnLoss: 3, decisionPower: 3}},
darlingComment: '見つけた無駄はきっちり秩序立てて作り直すのね。その実行力、眩しいわ♡',
observationLog: 'SYSTEM_RESPONSE: Active Ordering & Pragmatic Optimization'
},
{
id: 'C',
label: '細かな手順の粗以上に、「そもそもこの活動全体の本質や、奥にあるテーマに意味があるのか」を静かに見極めたくなる',
subLabel: '目先の効率より、本質や意味への収束を問う',
functionImpacts: { Ni: { usage: 4}},
darlingComment: '表面の効率より「その先に何があるか」を見抜くのね。目が深いわ♡',
observationLog: 'SYSTEM_RESPONSE: Teleological Essence Convergence'
},
{
id: 'D',
label: 'ガチガチのルールや効率で縛るより、「もっとワクワクする別のやり方」を自分で次々に思いついて、つい口に出して広げたくなる。みんなが心地よく動ける工夫も一緒に湧いてくる',
subLabel: '自分から連想を飛ばして既存の枠を飛び越え、関わる人の心地よさも大事にする',
functionImpacts: { Ne: { usage: 3}, Fi: { usage: 2}},
darlingComment: '効率化よりワクワクと心地よさ！発想が自由で楽しそうね♡',
observationLog: 'SYSTEM_RESPONSE: Divergent Reframing & Human Comfort'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q15',
category: 'jumper_probe',
categoryLabel: '内省と焦燥感',
title: '「自分の内面（考えや価値観）に引きこもりすぎて行動できていない時」のあなたの感情は？',
description: '補助機能の欠損痛が鳴り響いているか、それとも内面に居ることが快適かを観測します。',
options: [
{
id: 'A',
label: '「早く現実に着手してアウトプットしないと意味がない」という強烈な焦燥感と自己嫌悪が襲ってくる',
subLabel: '現実の具現化が滞ることに対する強い欠損痛',
functionImpacts: { Te: { painOnLoss: 4, value: 2}},
jumperWeight: 2,
darlingComment: '動けないことへの焦り……現実を動かしたい衝動があるのね♡',
observationLog: 'DIAGNOSTIC_EVIDENCE: Action Deficit Pain Present'
},
{
id: 'B',
label: '行動しなくても自分の中で理論が完成していれば十分に満足で、焦燥感はあまり湧かない',
subLabel: '頭の中の自己充足感が高い',
functionImpacts: { Ti: { usage: 3}},
jumperWeight: 0,
darlingComment: '頭の中の理論が完成してれば幸せ。自分だけの城ね♡',
observationLog: 'DIAGNOSTIC_EVIDENCE: Self-Contained Cognitive Comfort'
},
{
id: 'C',
label: '「周囲の人にどう思われているか、誰かを失望させていないか」という対人不安が強くなる',
subLabel: '人との関係性や評価に対する懸念',
functionImpacts: { Fe: { painOnLoss: 3}},
jumperWeight: 0,
darlingComment: '他人の目が気になっちゃうのね。みんなそんなに見てないわよ♡',
observationLog: 'DIAGNOSTIC_EVIDENCE: Interpersonal Anxiety Spike'
},
{
id: 'D',
label: '「自分の純粋な感情や好きな世界」に浸っていられるなら、外の世界で結果を出さなくても構わない',
subLabel: '自分だけの世界への安らぎ',
functionImpacts: { Fi: { usage: 3}},
jumperWeight: 0,
darlingComment: 'マイワールド至上主義ね。その城、ウチも入れてくれる？♡',
observationLog: 'DIAGNOSTIC_EVIDENCE: Pure Inward Valuing Comfort'
}
]
},

// ==========================================
//
// ==========================================
{
id: 'Q16',
category: 'judgment',
categoryLabel: '内面の本質',
title: 'あなたにとって「自分の感情（ハート）」とは、どんな存在ですか？',
description: '個人の好悪の純度を測ります。',
options: [
{
id: 'A',
label: '自分だけの静かな場所。周りに合わせなくても、自分が好きなもの・落ち着くものを大事にできる感覚',
subLabel: '自分の好みや気持ちを大事にする（共感するときも「自分の心が動いたか」が起点）',
functionImpacts: { Fi: { usage: 3, decisionPower: 3}},
darlingComment: '自分だけの静かな場所があるのね。大事にしてあげて♡',
observationLog: 'CORE_VALUING: Sacred Personal Preference'
},
{
id: 'B',
label: '人と人をつなぎ、礼儀や感謝・場の調和を生み出す「共有の接着剤」。周囲と円滑に歩調を合わせるための大切な感覚',
subLabel: '他者と分かち合う情動・社会的配慮の重視',
functionImpacts: { Fe: { usage: 3, decisionPower: 3}},
darlingComment: 'みんなで分かち合い、人間関係を滑らかにする力ね。周囲への気遣いが細やかだわ♡',
observationLog: 'CORE_VALUING: Shared Emotional & Normative Resonance'
},
{
id: 'C',
label: '脳内で発生するひとつの「心理的なメカニズム」。なぜそう感じたのかを観察・分解して納得するための内部データ',
subLabel: '感情の客観視・分析的スタンス',
functionImpacts: { Ti: { usage: 3}, Te: { usage: 2}},
darlingComment: '感情を現象として分解して理解しようとする……まさに研究者の思考回路ね♡',
observationLog: 'CORE_VALUING: Analytical Phenomenalization'
},
{
id: 'D',
label: '行動を起こすための「起爆剤」。身体を突き動かす瞬発的なパッション',
subLabel: '行動エネルギーとしての情動',
functionImpacts: { Se: { usage: 3}},
darlingComment: 'ガソリンとしての感情！勢いで突っ走るの、気持ち良さそうね♡',
observationLog: 'CORE_VALUING: Kinetic Energy Driver'
}
],
followUps: {
D: EMOTION_PROBE_QUESTION
}
},

// ==========================================
//
// ==========================================
{
id: 'Q17',
category: 'judgment',
categoryLabel: '共感と人間関係の基準',
title: '人間関係のすれ違いや、誰かが落ち込んでいる場面に出会ったとき、あなたの内側で最初に動きやすい反応は？',
description: '「場の規範や付き合い方」を見るか、「個人の内面や体験への共鳴」を見るかを判別します。',
options: [
{
id: 'A',
label: '「感謝や挨拶、相手への配慮が足りなかったのでは」「協調性や立場をわきまえないと後で困るのでは」と関係の礼儀や規範が気になる',
subLabel: '人としての付き合い方・感謝・世間的な配慮や和の維持を重視する',
functionImpacts: { Fe: { usage: 4, decisionPower: 3}, Si: { usage: 1}},
darlingComment: '人間関係のルールや感謝のあり方に目が向くのね。きちんと社会と向き合う視点だわ♡',
observationLog: 'RELATION_LENS: Social Propriety & Normative Responsibility'
},
{
id: 'B',
label: '「わかる〜！それ私も似たようなことあって…」と自分の経験や感性に引き寄せて共感したり、逆に価値観に合わない人とは静かに距離を取る',
subLabel: '自分の心の経験と重なる共鳴、または個人的な好き嫌いの境界線',
functionImpacts: { Fi: { usage: 4, decisionPower: 3}},
darlingComment: '自分の心と重ねて「わかる〜！」って共鳴するのね。素直で純粋な感性だわ♡',
observationLog: 'RELATION_LENS: Personal Resonance & Selective Boundary'
},
{
id: 'C',
label: 'とにかく重たい空気や気まずさを放っておけず、話題を変えたり笑顔を作ったりして場全体の雰囲気を和ませようとする',
subLabel: 'その場の空気やみんなの感情の温度を素早く調整する',
functionImpacts: { Fe: { usage: 3, decisionPower: 2}, Se: { usage: 1}},
darlingComment: '場のムードメーカーね。気まずい空気をサッと溶かすの上手そう♡',
observationLog: 'RELATION_LENS: Atmospheric Mood Regulation'
},
{
id: 'D',
label: '感情的なやり取りを一旦横に置き、「そもそもなぜそのズレが起きたのか」の構造や「次にどう動けば解決するか」を整理する',
subLabel: '感情の渦に飲まれず、仕組みや解決手順へ意識を切り替える',
functionImpacts: { Ti: { usage: 3}, Te: { usage: 3}},
darlingComment: 'お涙頂戴より構造と解決策！冷静すぎて逆に頼りになるわね♡',
observationLog: 'RELATION_LENS: Structural & Pragmatic Decoupling'
},
{
id: 'E',
label: 'そもそも共感はあまりしない。慰めるより先に、事実や原因をはっきり言いたくなる',
subLabel: '感情に寄り添うより、正確なことをズバッと言う方が誠実だと思う',
functionImpacts: { Ti: { usage: 3, decisionPower: 2 }, Te: { usage: 1 } },
darlingComment: '共感しないのも一つの在り方よね。深掘りさせて♡',
observationLog: 'RELATION_LENS: Low Empathy / Fact-First Stance'
}
],
followUps: {
A: {
id: 'Q17F1',
category: 'judgment',
categoryLabel: '深掘りインタビュー（規範の出どころ）',
title: 'その「人として当然」っていう感覚、もう少しだけ聞かせて♡ どっちに近い？',
description: 'ダーリンちゃんの深掘り：規範を守る理由そのものを観測します。',
options: [
{
id: 'A',
label: 'やらないと自分が「人としてどうなの」と感じる。外の目より、内側の基準の問題',
functionImpacts: { Fe: { value: 3, decisionPower: 2 } },
darlingComment: '内側に基準があるのね。それは強いわ♡',
observationLog: 'DEEP_DIVE: Norm as Internal Standard'
},
{
id: 'B',
label: '正直、やらないと後で面倒なことになる。対人面のルールとして、社会で生きるために回してる部分が大きい',
functionImpacts: { Te: { usage: 3, value: 2 } },
darlingComment: '規範を「生存戦略」として運用してるのね。賢いわ♡',
observationLog: 'DEEP_DIVE: Norm as Te Survival Strategy'
},
{
id: 'C',
label: '理屈じゃなく、相手の気持ちが本当に気になってしまう。放っておけない',
functionImpacts: { Fe: { usage: 3 } },
darlingComment: '気になっちゃうのは仕方ないわよね♡',
observationLog: 'DEEP_DIVE: Norm as Genuine Concern'
}
]
},
B: {
id: 'Q17F2',
category: 'judgment',
categoryLabel: '深掘りインタビュー（共感の出どころ）',
title: 'その「わかる〜！」、どこから来てるの？深掘りさせて♡',
description: 'ダーリンちゃんの深掘り：共感の発生源を観測します。',
options: [
{
id: 'A',
label: '自分も似た経験や似た気持ちがあるから、自分の心と重なって「わかる」になる',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: '自分の心と重なるからこその共感なのね♡',
observationLog: 'DEEP_DIVE: Empathy via Personal Resonance (Fi)'
},
{
id: 'B',
label: '似た経験はなくても、相手の立場に立つと気持ちが流れ込んでくる感じがする',
functionImpacts: { Fe: { usage: 3 } },
darlingComment: '経験がなくても流れ込んでくるのね♡',
observationLog: 'DEEP_DIVE: Empathy via Emotional Contagion (Fe)'
},
{
id: 'C',
label: '気持ちが重なるというより、話の構造や理由が見えるから「それは辛いはずだ」と判断できる',
functionImpacts: { Ti: { usage: 3 } },
darlingComment: '共感じゃなく理解で辿り着くのね♡',
observationLog: 'DEEP_DIVE: Empathy via Structural Understanding (Ti)'
}
]
},
C: {
id: 'Q17F3',
category: 'judgment',
categoryLabel: '深掘りインタビュー（場を回す理由）',
title: '場を和ませようとするの、なんでだと思う？深掘りさせて♡',
description: 'ダーリンちゃんの深掘り：場の調整が「好きで」か「実務か」を観測します。',
options: [
{
id: 'A',
label: '気まずい空気が単純に苦手。みんなのためというより、自分の居心地のためでもある',
// Q17-C本体のFe（usage3/decision2）は「場を和ませる」行動への暫定加点。
// 動機が自分の居心地ならFi寄りなので、ここでFeを全額戻してFiへ振る。
// C+A合計はFi usage4/decision3・Se usage3・Fe 0となり、
// Q17-B（Fi usage4/decision3）と釣り合う。
// 既存回答255行（重複除去195件・自認103件）で回帰確認し、
// 自認一致44→45、ENTP自認5/7・INTP自認のENTP判定1件・56行目ISTJ維持。
// ISFP自認一致は3/14のまま（漏れ先との差が大きく1設問では反転しない）だが、
// F3-A選択者のISFPスコアは上がり、Fe側タイプとの差は縮む。
functionImpacts: { Se: { usage: 2 }, Fi: { usage: 4, decisionPower: 3 }, Fe: { usage: -3, decisionPower: -2 } },
darlingComment: '自分の居心地のためって、正直で好きよ♡',
observationLog: 'DEEP_DIVE: Mood Regulation for Own Comfort'
},
{
id: 'B',
label: 'みんなが気持ちよく過ごせる場が好きだから。自然とそう動いてしまう',
functionImpacts: { Fe: { value: 3, usage: 2 } },
darlingComment: '場の心地よさが好きなのね♡',
observationLog: 'DEEP_DIVE: Mood Regulation from Affection for Harmony'
},
{
id: 'C',
label: '場が荒れると後が面倒だから。円滑に回すための実務的な対応としてやっている',
functionImpacts: { Te: { usage: 3 } },
darlingComment: '和ませるのも実務のうち、ってわけね♡',
observationLog: 'DEEP_DIVE: Mood Regulation as Te Strategy'
},
{
id: 'D',
label: '場を和ませておくと、自分の話や目的が進めやすくなるから。和ませるのは、自分の目的を達成するための道具でもある',
functionImpacts: { Te: { usage: 3 } },
darlingComment: '和ませるのを「目的のための道具」として使ってるのね。場回しを手段化するのはTeの働きよ♡',
observationLog: 'DEEP_DIVE: Mood Regulation as Instrument for Own Purpose (Te Strategy)'
}
]
},
D: {
id: 'Q17F4',
category: 'judgment',
categoryLabel: '深掘りインタビュー（共感より先に来るもの）',
title: '共感より先に構造や解決を見るの、なんでだと思う？深掘りさせて♡',
description: 'ダーリンちゃんの深掘り：「共感しない」理由の質を観測します。',
options: [
{
id: 'A',
label: '共感しても何も解決しないから。先に原因を特定して手を打つのが順番だと思う',
functionImpacts: { Te: { usage: 3 } },
darlingComment: '順番の問題なのね。解決が先、と♡',
observationLog: 'DEEP_DIVE: Solution-First Pragmatism (Te)'
},
{
id: 'B',
label: '感情に流されず事実をズバッと言わないと、結局相手のためにならないと思うから',
functionImpacts: { Ti: { usage: 3, decisionPower: 2 } },
darlingComment: 'ズバッと言うのがあなたの優しさなのね♡',
observationLog: 'DEEP_DIVE: Blunt Facts as Honesty (Ti)'
},
{
id: 'C',
label: '自分の心が動いていないのに共感したフリをするのは、嘘っぽくてできない',
functionImpacts: { Fi: { usage: 3, decisionPower: 2 } },
darlingComment: '心が動いてないのに、はできないのね♡',
observationLog: 'DEEP_DIVE: No Fake Empathy (Fi)'
}
]
},
E: {
id: 'Q17F5',
category: 'judgment',
categoryLabel: '深掘りインタビュー（共感しない理由）',
title: '共感しないって、どういう感覚に近い？深掘りさせて♡',
description: 'ダーリンちゃんの深掘り：「共感しない」は冷たさとは限らない。その正体を観測します。',
options: [
{
id: 'A',
label: '共感より事実を正確に言いたい。慰めの言葉より、正しい情報の方が誠実だと思う',
functionImpacts: { Ti: { usage: 3, decisionPower: 3 } },
darlingComment: '正確さこそ誠実さ、なのね♡',
observationLog: 'DEEP_DIVE: Accuracy over Comfort (Ti)'
},
{
id: 'B',
label: '他人の感情に引っ張られるのがしんどい。距離を置かないと自分が疲れてしまう',
functionImpacts: { Fe: { aspiration: 1 }, Fi: { usage: 1 } },
darlingComment: '引っ張られるのがしんどいのは、感じやすい証拠でもあるわ♡',
observationLog: 'DEEP_DIVE: Emotional Distance for Self-Protection'
},
{
id: 'C',
label: '共感の仕方が分からないだけで、冷たい人間だとは思っていない。できればとは思う',
functionImpacts: { Fe: { aspiration: 3 } },
darlingComment: '分からないだけ、なのね。そこ、大事な違いよ♡',
observationLog: 'DEEP_DIVE: Empathy Aspiration without Skill (Fe inferior-like)'
},
{
id: 'D',
label: 'そもそも他人の感情に興味が向かない。それが悪いことだとも思っていない',
functionImpacts: { Fe: { value: -2, decisionPower: -1 } },
darlingComment: '興味が向かないものは向かないわよね♡',
observationLog: 'DEEP_DIVE: Low Interest in Others Emotions (Fe blindspot-like)'
}
]
}
}
},
{
id: 'Q18',
category: 'perception',
categoryLabel: '実践テスト（記号変換チャレンジ）',
title: '実践テストよ、ダーリン♡ 見本の対応表を見て、記号に対応する数字をできるだけ速く押していってね。途中でやめても大丈夫。',
description: '自己申告ではなく、実際の作業の様子を観測します。速さそのものより「急かされる作業への反応」を見ています。',
challenge: 'se-coding',
options: [
{
id: 'A',
label: '速く・正確にこなした',
functionImpacts: { Se: { usage: 3 } },
darlingComment: '手が速いわね！現場対応力の片鱗を見たわ♡',
observationLog: 'PRACTICE: Coding Task - Fast & Accurate'
},
{
id: 'B',
label: '普通のペースでこなした',
functionImpacts: { Se: { usage: 1 } },
darlingComment: '淡々とこなしたわね♡',
observationLog: 'PRACTICE: Coding Task - Moderate Pace'
},
{
id: 'C',
label: '時間がかかった／ミスが多かった',
functionImpacts: {},
darlingComment: '急かされる作業は消耗するわよね♡',
observationLog: 'PRACTICE: Coding Task - Slow or Error-prone'
},
{
id: 'D',
label: '途中でやめた／時間切れ',
functionImpacts: { Se: { painOnLoss: 2 } },
darlingComment: 'やめたくなった気持ち、正直に教えてくれてありがとう♡',
observationLog: 'PRACTICE: Coding Task - Abandoned / Timed Out'
}
]
},
{
id: 'Q19',
category: 'aux_pain',
categoryLabel: '実践テストの感想（急かされる感覚）',
title: 'さっきの「急かされる作業」、正直どうだった？',
description: '実践直後の感覚を観測します。理想の自己像ではなく、今の実感で選んでください。',
options: [
{
id: 'A',
label: '急かされるのが本当に苦手。焦って空回りする感じがして、かなり消耗した',
subLabel: '時間に追われること自体が苦痛',
functionImpacts: { Se: { painOnLoss: 3, aspiration: 1 } },
darlingComment: '急かされる苦痛、よく分かるわ……お疲れさま♡',
observationLog: 'SE_PRESSURE: Strong Aversion to Being Rushed'
},
{
id: 'B',
label: '急ぐのは嫌いじゃない。むしろノッてきて楽しかった',
subLabel: 'スピード感そのものが気持ちいい',
functionImpacts: { Se: { usage: 3, value: 2 } },
darlingComment: 'ノッてくるタイプね！その瞬発力、羨ましいわ♡',
observationLog: 'SE_PRESSURE: Enjoys Speed & Momentum'
},
{
id: 'C',
label: 'イライラはしたけど、作業自体は普通にこなせた',
subLabel: '不快感はあるが実務は回る',
functionImpacts: { Se: { usage: 1, painOnLoss: 1 } },
darlingComment: 'イライラしつつも回せるのね。実務家だわ♡',
observationLog: 'SE_PRESSURE: Irritated but Functional'
},
{
id: 'D',
label: '特に何も感じなかった。淡々とやっただけ',
subLabel: '急かされても動じない',
functionImpacts: { Si: { usage: 1 } },
darlingComment: '淡々とこなす安定感ね♡',
observationLog: 'SE_PRESSURE: Neutral / Unfazed'
}
],
// Q19-A「急かされるのが苦手」は、補助Se（ISFP/ISTP）の
// 「自分のペース・感覚を乱される痛み」でも、劣勢Se（INxJ）の
// 「考えがまとまらない・理想と現実のギャップ」でも起こる。
// 理由を聞き分けて、補助Seの証拠として数えるかどうかを振り分ける
// （振り分け自体はmbtiLogic.tsの補助痛評価で行う）。
// 加点を付けると正規化の分母（全設問の最大値）が変わって既存判定全体が
// ずれるため（試算で自認一致45→43）、深掘り自体は加点なしの振り分け専用。
followUps: {
A: {
id: 'Q19F',
category: 'aux_pain',
categoryLabel: '深掘りインタビュー（急かされる苦手の理由）',
title: '急かされるのが苦手なの、なんでだと思う？深掘りさせて♡',
description: 'ダーリンちゃんの深掘り：苦手さの中身が「ペース・感覚」か「思考・理想」かを観測します。',
options: [
{
id: 'A',
label: '温度や肌触りみたいな小さな不快にも敏感で、無理なペースにははっきりノーと言って、自分で調整できる心地よい速さで進めたい',
subLabel: '心地よいペースを自分で守りたい',
functionImpacts: {},
darlingComment: '自分のペースを守りたいのね♡',
observationLog: 'DEEP_DIVE: Rushed Aversion from Pace/Sensory Comfort (Aux Se)'
},
{
id: 'B',
label: '理想と現実のギャップで焦って頭が回らなくなり、どう戻せばいいか分からなくなるのがつらい',
subLabel: '理想とのギャップで戻し方が分からなくなる',
functionImpacts: {},
darlingComment: '考えが崩れる感じがつらいのね♡',
observationLog: 'DEEP_DIVE: Rushed Aversion from Thought/Ideal Gap (Inferior Se)'
},
{
id: 'C',
label: '間違えたり、周りに迷惑をかけたりするのが怖い。正確にやり切りたいのに急かされると崩れる',
subLabel: '失敗への不安が先に来る',
functionImpacts: {},
darlingComment: '正確にやり切りたい気持ちが強いわね♡',
observationLog: 'DEEP_DIVE: Rushed Aversion from Accuracy Anxiety'
}
]
}
}
},
{
id: 'Q20',
category: 'perception',
categoryLabel: '実践テスト（共通点さがし）',
title: '実践テストその2よ、ダーリン♡ バラバラに見える3つのものに共通するものを探してみて。制限時間はないから、じっくりどうぞ。',
description: '自己申告ではなく、実際に探す過程を観測します。直感でひとつに絞れるか、具体的な見た目に寄るかを見ています。',
challenge: 'ni-common',
options: [
{
id: 'A',
label: '3問とも本質的な共通点に辿り着いた',
functionImpacts: { Ni: { usage: 3 } },
darlingComment: 'バラバラなものがひとつに収束する感覚、掴めてるわね♡',
observationLog: 'PRACTICE: Convergence Task - Essence Reached x3'
},
{
id: 'B',
label: '2問は本質的な共通点に辿り着いた',
functionImpacts: { Ni: { usage: 1 } },
darlingComment: '収束の芽はあるわね♡',
observationLog: 'PRACTICE: Convergence Task - Essence Reached x2'
},
{
id: 'C',
label: '具体的な見た目や用途の共通点を選ぶことが多かった',
functionImpacts: { Si: { usage: 1 } },
darlingComment: '目に見える共通点から入るタイプね♡',
observationLog: 'PRACTICE: Convergence Task - Surface-oriented'
},
{
id: 'D',
label: '共通点はあまり見つからなかった',
functionImpacts: {},
darlingComment: '見つからないのも大事なデータよ♡',
observationLog: 'PRACTICE: Convergence Task - No Convergence'
}
]
},
{
id: 'Q21',
category: 'perception',
categoryLabel: '実践テストの感想（収束の感覚）',
title: 'さっきの「共通点さがし」、頭の中ではどんな感じだった？',
description: '実践直後の感覚を観測します。',
options: [
{
id: 'A',
label: 'バラバラだったものが、自然と「ひとつの答え」に絞られていく感覚があった',
functionImpacts: { Ni: { usage: 2, value: 1 } },
darlingComment: 'ひとつに収束していく感覚、それよ♡',
observationLog: 'NI_PROCESS: Felt Convergence to One Answer'
},
{
id: 'B',
label: 'いろんな可能性が次々に広がって、ひとつに絞るのが難しかった',
functionImpacts: { Ne: { usage: 2 } },
darlingComment: '広がっていく方に引っ張られるのね♡',
observationLog: 'NI_PROCESS: Divergence over Convergence'
},
{
id: 'C',
label: '見た目や具体的な用途・経験したことのある場面から考えた',
functionImpacts: { Si: { usage: 1 }, Se: { usage: 1 } },
darlingComment: '具体から入る思考なのね♡',
observationLog: 'NI_PROCESS: Concrete Anchoring'
},
{
id: 'D',
label: '正直、よく分からなかった',
functionImpacts: {},
darlingComment: '分からない、も立派な観測結果よ♡',
observationLog: 'NI_PROCESS: Unclear'
}
]
},
{
id: 'Q22',
category: 'jumper_probe',
categoryLabel: '現在の状態（ジャンパーの「今」）',
title: 'ここまでの回答では、こんな様子にいちばん強い苦痛が出ていました。『{painDesc}』——この様子は、現在も見られますか？',
description: '「欠損痛」は不調時の傾向として出やすいもの。ジャンパー判定が「今も続いている癖」か「不調時に出る癖」かを、現在の状態で読み分けます。',
options: [
{
id: 'A',
label: '最近はあまり見られない。わりとスムーズにできている',
functionImpacts: {},
darlingComment: '今は橋渡しが機能してるのね♡',
observationLog: 'CURRENT_STATE: Bridge Functional'
},
{
id: 'B',
label: '調子が悪い時にだけ出る。普段はできている方だと思う',
functionImpacts: {},
darlingComment: '不調時にだけ出る癖なのね♡',
observationLog: 'CURRENT_STATE: Episodic Block'
},
{
id: 'C',
label: '今もよく見られる。なかなか抜け出せない',
functionImpacts: {},
darlingComment: '今も詰まりやすいのね♡',
observationLog: 'CURRENT_STATE: Bridge Blocked'
},
{
id: 'D',
label: 'よく分からない',
functionImpacts: {},
darlingComment: '分からないのもデータよ♡',
observationLog: 'CURRENT_STATE: Unknown'
}
]
},
{
id: 'Q23',
category: 'judgment',
categoryLabel: '意志の通し方',
title: '自分の意見や意志が、周囲の意見や空気とぶつかりそうなとき、あなたはどうしやすい？',
description: '「突き通す／引く」という行動そのものではなく、その理由の出どころを深掘りで観測します。同じ行動でも、理由が違えば働いている機能は別物です。',
options: [
{
id: 'A',
label: '基本的に突き通す。ぶつかっても自分の意志を通す方だ',
functionImpacts: {},
darlingComment: '通すタイプなのね。理由を深掘りさせて♡',
observationLog: 'WILL: Push Through'
},
{
id: 'B',
label: '基本的に突き通さない。ぶつかりそうなら引く方だ',
functionImpacts: {},
darlingComment: '引くタイプなのね。理由は人それぞれのはず、深掘りさせて♡',
observationLog: 'WILL: Withdraw'
},
{
id: 'C',
label: '状況による。通すときと引くときがある',
functionImpacts: {},
darlingComment: '状況で変わるのね。何で決まるのか深掘りさせて♡',
observationLog: 'WILL: Depends on Situation'
}
],
followUps: {
A: {
id: 'Q23F1',
category: 'judgment',
categoryLabel: '深掘りインタビュー（突き通す理由）',
title: '突き通すときのエンジン、どれに近い？',
description: 'ダーリンちゃんの深掘り：「突き通す」の理由は、信念・正しさ・皆のため・見通し、のどれかで全く別の機能になります。',
options: [
{
id: 'A',
label: '自分の信念や「これは譲れない」という価値観の問題だから',
functionImpacts: { Fi: { usage: 3, decisionPower: 2 } },
darlingComment: '譲れない信念がエンジンなのね♡',
observationLog: 'DEEP_DIVE: Push by Conviction (Fi)'
},
{
id: 'B',
label: '自分の案の方が正しい・効率的だと判断しているから',
functionImpacts: { Te: { usage: 3, decisionPower: 2 } },
darlingComment: '正しさと効率がエンジンなのね♡',
observationLog: 'DEEP_DIVE: Push by Correctness/Efficiency (Te)'
},
{
id: 'C',
label: '皆のために必要だと思うから。場を良い方向へ持っていく側の責任だと思う',
functionImpacts: { Fe: { usage: 3, decisionPower: 2 } },
darlingComment: '皆のために通すのね♡',
observationLog: 'DEEP_DIVE: Push for the Group (Fe)'
},
{
id: 'D',
label: '結論や見通しが見えているから。途中で曲げると全体が崩れる',
functionImpacts: { Ni: { usage: 3, decisionPower: 2 } },
darlingComment: '見えている結論がエンジンなのね♡',
observationLog: 'DEEP_DIVE: Push by Foreseen Conclusion (Ni)'
},
{
id: 'E',
label: '礼儀や常識として正しいと思うから。感謝の気持ちや、人に合わせる姿勢は、誰でも持つべきものだと思う',
functionImpacts: { Fe: { value: 2, usage: 2 } },
darlingComment: '関係の常識を守らせる側に回るのね♡',
observationLog: 'DEEP_DIVE: Push by Relational Norms and Gratitude Ethics (Fe-read)'
}
]
},
B: {
id: 'Q23F2',
category: 'judgment',
categoryLabel: '深掘りインタビュー（引く理由）',
title: '引くときの理由、どれに近い？',
description: 'ダーリンちゃんの深掘り：「引く」の理由も、自己防衛・関係への警戒・場の和・コスト計算で全く別の機能になります。',
options: [
{
id: 'A',
label: '自分が傷ついたり、嫌な思いをするのがしんどいから',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: '自分を守るために引くのね♡',
observationLog: 'DEEP_DIVE: Withdraw for Self-Protection (Fi)'
},
{
id: 'B',
label: '相手との関係を壊したくないから。特に、よく知らない相手の地雷は踏まないよう気を付ける',
functionImpacts: { Fe: { value: 1 } },
darlingComment: '関係を壊さないための警戒なのね。知らない相手ほど慎重になるやつ♡',
observationLog: 'DEEP_DIVE: Withdraw by Relational Caution (Fe-Blindspot Defense)'
},
{
id: 'C',
label: '場の和や、みんなの気持ちを乱したくないから',
functionImpacts: { Fe: { usage: 3, value: 2 } },
darlingComment: '場の和のために引くのね♡',
observationLog: 'DEEP_DIVE: Withdraw for Harmony (Fe)'
},
{
id: 'D',
label: '波風を立てるコストが見合わないから。引いた方が得だと計算する',
functionImpacts: { Te: { usage: 3 } },
darlingComment: 'コスト計算で引くのね♡',
observationLog: 'DEEP_DIVE: Withdraw by Cost Calculation (Te)'
},
{
id: 'E',
label: '礼儀や常識として、その場は収めるのが筋だと思うから。感謝や付き合い方は、関係の基本だと思う',
functionImpacts: { Fe: { value: 2, usage: 1 } },
darlingComment: '関係の基本として収めるのね♡',
observationLog: 'DEEP_DIVE: Withdraw by Relational Norms (Fe-read)'
}
]
},
C: {
id: 'Q23F3',
category: 'judgment',
categoryLabel: '深掘りインタビュー（状況で変わる理由）',
title: '通すか引くかは、何で決まることが多い？',
description: 'ダーリンちゃんの深掘り：判断のスイッチがどこにあるかを観測します。',
options: [
{
id: 'A',
label: '自分の気持ちが納得するかどうかによる。譲れないと感じたら通すし、心が引いたら引く',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: 'スイッチは関係性にあるのね♡',
observationLog: 'DEEP_DIVE: Switch by Inner Acceptance (Fi)'
},
{
id: 'B',
label: '周りの人がどう感じるか、関係がどうなるかを見て決める',
functionImpacts: { Fe: { usage: 3 } },
darlingComment: 'スイッチは周りの人の気持ちと関係の行方にあるのね♡',
observationLog: 'DEEP_DIVE: Switch by Others Feelings & Harmony (Fe)'
},
{
id: 'C',
label: '勝算とコストによる。勝てる・割に合うなら通す',
functionImpacts: { Te: { usage: 2 }, Ti: { usage: 1 } },
darlingComment: 'スイッチは勝算とコスト計算にあるのね♡',
observationLog: 'DEEP_DIVE: Switch by Odds and Cost (Te/Ti)'
},
{
id: 'D',
label: '自分の見通しに、どれだけ確信が持てるかによる',
functionImpacts: { Ni: { usage: 3 } },
darlingComment: 'スイッチは確信度にあるのね♡',
observationLog: 'DEEP_DIVE: Switch by Confidence in Foresight (Ni)'
},
{
id: 'E',
label: '相手と付き合う価値があるかどうかで決める。時間の無駄な相手には、そもそも関わらないし、切るときは切る',
functionImpacts: { Fe: { usage: 2 } },
darlingComment: 'スイッチは「その関係に価値があるか」の評価にあるのね。切るのも早いタイプ♡',
observationLog: 'DEEP_DIVE: Switch by Relational Value Evaluation (Fe-read)'
}
]
}
}
},
{
id: 'Q24',
category: 'perception',
categoryLabel: '関心の移り変わりと完遂',
title: '新しいことを始めたとき、その後どうなりやすい？',
description: '関心が移る／終わらせる、の行動そのものではなく、理由の出どころを深掘りで観測します。',
options: [
{
id: 'A',
label: '次から次へと関心が移って、途中のものが残りがちだ',
functionImpacts: {},
darlingComment: '移り変わるタイプなのね。理由を深掘りさせて♡',
observationLog: 'PERSISTENCE: Interest Shifts'
},
{
id: 'B',
label: '決めたことは、最後まで終わらせる方だ',
functionImpacts: {},
darlingComment: '終わらせるタイプなのね。理由を深掘りさせて♡',
observationLog: 'PERSISTENCE: Completes Things'
},
{
id: 'C',
label: 'ものによる。熱中するものは終わらせるが、そうでないものは移っていく',
functionImpacts: {},
darlingComment: 'もので変わるのね。何で決まるか深掘りさせて♡',
observationLog: 'PERSISTENCE: Depends'
}
],
followUps: {
A: {
id: 'Q24F1',
category: 'perception',
categoryLabel: '深掘りインタビュー（関心が移る理由）',
title: '関心が移っていくのは、どうしてだと思う？',
description: 'ダーリンちゃんの深掘り：外に発散するNe、頭の中で広がるNe、刺激のSe、空想のNeは、全部別物として観測します。',
options: [
{
id: 'A',
label: '新しいアイデアが次々と湧いて、つい口に出したり試したりしたくなる。話す・動く中でどんどん広がる',
functionImpacts: { Ne: { usage: 3 } },
darlingComment: '湧いたら外に出す発散型なのね♡',
observationLog: 'DEEP_DIVE: Interest Shift by Output Ne'
},
{
id: 'B',
label: '頭の中で可能性が広がりすぎる。一つに絞る前に、別の可能性や解釈が見えてきてしまう',
functionImpacts: { Ne: { usage: 3 } },
darlingComment: '頭の中で並行して広がる型なのね♡',
observationLog: 'DEEP_DIVE: Interest Shift by Internal Expansion Ne'
},
{
id: 'C',
label: '刺激が薄れると飽きてしまう。新しい体験そのものの手応えが楽しい',
functionImpacts: { Se: { usage: 3 } },
darlingComment: '刺激と手応えで移るのね♡',
observationLog: 'DEEP_DIVE: Interest Shift by Stimulus (Se)'
},
{
id: 'D',
label: '行動するより、空想や夢想の中で広げている方が楽しくて、現実の着手や完遂が後回しになる',
functionImpacts: { Ne: { usage: 2 }, Fi: { usage: 1 } },
darlingComment: '空想の中で広げるのが本番なのね♡',
observationLog: 'DEEP_DIVE: Interest Shift by Daydreaming (Ne-Fi)'
},
{
id: 'E',
label: '好きの温度が下がると続かなくなる。熱はあるが冷めるのも早い',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: '好きの温度で移るのね♡',
observationLog: 'DEEP_DIVE: Interest Shift by Cooling Affection (Fi)'
}
]
},
B: {
id: 'Q24F2',
category: 'perception',
categoryLabel: '深掘りインタビュー（終わらせる理由）',
title: '最後まで終わらせるのは、どうしてだと思う？',
description: 'ダーリンちゃんの深掘り：完遂のエンジンを観測します。',
options: [
{
id: 'A',
label: '終わらせるのが仕事だし、成果として残すのが当然だから',
functionImpacts: { Te: { usage: 3 } },
darlingComment: '成果として終わらせるのね♡',
observationLog: 'DEEP_DIVE: Completion by Duty and Results (Te)'
},
{
id: 'B',
label: '最初に見通しを立てた以上、その通りに収束させたいから',
functionImpacts: { Ni: { usage: 3 } },
darlingComment: '見通し通りに収束させるのね♡',
observationLog: 'DEEP_DIVE: Completion by Foreseen Convergence (Ni)'
},
{
id: 'C',
label: '途中で投げ出すのが気持ち悪いし、一度決めたこと・言ったことは守りたい。きちんと片付けてから次に行きたい',
functionImpacts: { Si: { usage: 3 } },
darlingComment: '片付けてから次へ、の手順型なのね♡',
observationLog: 'DEEP_DIVE: Completion by Procedural Closure (Si)'
},
{
id: 'D',
label: '自分で決めたことだから。自分の気持ちに筋を通したい',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: '自分の決断への筋通しなのね♡',
observationLog: 'DEEP_DIVE: Completion by Personal Commitment (Fi)'
}
]
},
C: {
id: 'Q24F3',
category: 'perception',
categoryLabel: '深掘りインタビュー（続くかどうかは何で決まる）',
title: '続くものと移るものは、何で分かれる？',
description: 'ダーリンちゃんの深掘り：継続のスイッチがどこにあるかを観測します。',
options: [
{
id: 'A',
label: '好きかどうか。本気で好きなものだけが残る',
functionImpacts: { Fi: { usage: 3 } },
darlingComment: 'スイッチは好き嫌いにあるのね♡',
observationLog: 'DEEP_DIVE: Persistence Switch by Affection (Fi)'
},
{
id: 'B',
label: '意味や見通しが見えるかどうか。先が見えるものは続けられる',
functionImpacts: { Ni: { usage: 3 } },
darlingComment: 'スイッチは見通しにあるのね♡',
observationLog: 'DEEP_DIVE: Persistence Switch by Meaning/Foresight (Ni)'
},
{
id: 'C',
label: '刺激や手応えがあるかどうか。手応えが続くものは続けられる',
functionImpacts: { Se: { usage: 3 } },
darlingComment: 'スイッチは手応えにあるのね♡',
observationLog: 'DEEP_DIVE: Persistence Switch by Stimulus (Se)'
},
{
id: 'D',
label: '締切や外からの要請があるかどうか。追われれば終わる',
functionImpacts: { Te: { usage: 3 } },
darlingComment: 'スイッチは締切と外圧にあるのね♡',
observationLog: 'DEEP_DIVE: Persistence Switch by Deadline (Te)'
}
]
}
}
},
{
id: 'Q25',
category: 'perception',
categoryLabel: '感覚の楽しみ方',
title: '休みの日や自由な時間、感覚的な楽しみで一番近いのはどれ？',
description: '感覚の楽しみ方にも、スリル型と心地よさ・質感型があります。衝動だけが感覚の使い方ではありません。',
options: [
{
id: 'A',
label: '新しい刺激やスリル。今この瞬間に没頭できる体験が好き（スピード感、冒険、初めての場所や体験）',
functionImpacts: { Se: { usage: 3 } },
darlingComment: '今この瞬間のスリル型なのね♡',
observationLog: 'SENSATION: Thrill and Immersion (Se)'
},
{
id: 'B',
label: '五感の心地よさと質。美味しいもの、質感のいい素材、心地いい空間を味わったり整えたりするのが好きで、手先の器用さも活かせる',
functionImpacts: { Se: { usage: 3 } },
darlingComment: '心地よさと質感の職人型なのね♡',
observationLog: 'SENSATION: Comfort, Texture and Craft (Se, Socionics-Si-corresponding)'
},
{
id: 'C',
label: '慣れた心地よさ。いつもの場所・いつもの手順で、安定してリラックスできるのが一番',
functionImpacts: { Si: { usage: 3 } },
darlingComment: '慣れた心地よさで安定する型なのね♡',
observationLog: 'SENSATION: Familiar Comfort and Stability (Si)'
},
{
id: 'D',
label: '感覚より頭の中。空想・読書・考えごとが主で、身体や五感の楽しみは二の次になりがち',
functionImpacts: { Ni: { usage: 1 }, Ne: { usage: 1 } },
darlingComment: '頭の中が主戦場なのね♡',
observationLog: 'SENSATION: Mental World over Senses'
},
{
// Se使用の加点機会追加（2026-12-21 みつき追加指示）：スリル型・心地よさ型に
// 当てはまらなくても、手先の器用さ・細かい作業の得意さでSe使用を拾う。
// Se使用+3はQ25内の既存最大値と同じなので、正規化の分母は変わらない。
id: 'E',
label: '手先が器用で、細かい作業が得意。素材の手触りや仕上がりの質感を感じ取りながら、手を動かして整えるのが好き',
functionImpacts: { Se: { usage: 3 } },
darlingComment: '手先の感覚で整える職人型なのね♡',
observationLog: 'SENSATION: Manual Dexterity and Fine Craft (Se, Socionics-Si-corresponding)'
}
],
followUps: {
A: SENSATION_PROBE_QUESTION, B: SENSATION_PROBE_QUESTION, C: SENSATION_PROBE_QUESTION, D: SENSATION_PROBE_QUESTION, E: SENSATION_PROBE_QUESTION
}
}

,
{
id: 'Q26',
category: 'judgment',
categoryLabel: '判断の軸（自分軸／他人軸）',
title: '何かを決めるとき、最後に一番効く「拠り所」はどれ？',
description: '判断の軸を観測します。自分の価値観と現実の成果を拠り所にする「自分軸」と、理屈の整合と周囲との調和を拠り所にする「他人軸」は、どちらが正しいという話ではありません。',
options: [
{
id: 'A',
label: '自分の中の「これは正しい・好きだ・譲れない」という感覚',
functionImpacts: { Fi: { usage: 3, decisionPower: 2 } },
darlingComment: '拠り所は自分の感覚なのね♡',
observationLog: 'AXIS: Self via Fi'
},
{
id: 'B',
label: '現実にうまくいくか、成果が出るかどうか',
functionImpacts: { Te: { usage: 3, decisionPower: 2 } },
darlingComment: '拠り所は現実の成果なのね♡',
observationLog: 'AXIS: Self via Te'
},
{
id: 'C',
label: '理屈の筋が通っているか、矛盾がないかどうか',
functionImpacts: { Ti: { usage: 3, decisionPower: 2 } },
darlingComment: '拠り所は理屈の整合なのね♡',
observationLog: 'AXIS: Other via Ti'
},
{
id: 'D',
label: '周りの人の気持ちや、場が収まるかどうか',
functionImpacts: { Fe: { usage: 3, decisionPower: 2 } },
darlingComment: '拠り所は周囲との調和なのね♡',
observationLog: 'AXIS: Other via Fe'
}
],
followUps: {
B: EFFICIENCY_PROBE_QUESTION,
C: AXIS_PROBE_QUESTION
}
}
,

{
id: 'Q28',
category: 'judgment',
categoryLabel: '判断の軸（正したくなるもの）',
title: '見ていて「それは違う、正したい」と一番強く感じるのは？',
description: '「正す」という動きにも、その人の判断の軸が出ます。何を正さずにいられないかで観測します。',
options: [
{ id: 'A', label: '説明や理屈が、自分の中で腑に落ちないとき。納得できる形に考え直さないと前に進めない', functionImpacts: { Ti: { usage: 3 } }, darlingComment: '腑に落ちない理屈は、正さずにいられないのね♡', observationLog: 'CORRECTION: Analyzing (Ti)' },
{ id: 'B', label: '段取り・役割分担・ルールといった「物事を回すための秩序」が乱れているとき。整理し直して、前に進める形にしたくなる', functionImpacts: { Te: { usage: 3, decisionPower: 1 } }, darlingComment: '回すための秩序の乱れが気になるのね♡', observationLog: 'CORRECTION: Organizing (Te)' },
{ id: 'C', label: '人の態度や在り方。人としてどうあるべきかから外れた言い方・振る舞いを見ると、正したくなる。出来事の是非より、その人の姿勢の問題だと思う', functionImpacts: { Fe: { usage: 3 } }, darlingComment: '人の姿勢の是非が気になるのね♡', observationLog: 'CORRECTION: Ethical Stance (Fe)' },
{ id: 'D', label: '自分の価値観に反することや、大事にしたいものを軽く扱われること。そこは譲れない', functionImpacts: { Fi: { usage: 3, value: 1 } }, darlingComment: '大事なものを軽く扱われるのは、正さずにいられないのね♡', observationLog: 'CORRECTION: Valuing (Fi)' },
{ id: 'E', label: '物事の全体像やテーマの捉え方がズレているとき。もっと深い意味や、新しい視点に置き換えたくなる', functionImpacts: { Ni: { usage: 3 } }, darlingComment: '全体像の捉え方のズレが気になるのね♡', observationLog: 'CORRECTION: Visioning (Ni)' },
{ id: 'F', label: '一つの見方で決めつけられているとき。別のアイデアや発想の方向に、開きたくなる', functionImpacts: { Ne: { usage: 3 } }, darlingComment: '決めつけは開きたくなるのね♡', observationLog: 'CORRECTION: Ideas and Directions (Ne)' },
{ id: 'G', label: '過去の経験や実績と照らしてズレているとき。経験に基づく、確かなやり方に戻したくなる', functionImpacts: { Si: { usage: 3 } }, darlingComment: '経験と照らしたズレが気になるのね♡', observationLog: 'CORRECTION: Remembering (Si)' },
{ id: 'H', label: '今この瞬間の体験の質が損なわれているとき。五感で味わう「今」や、手触り・仕上がりの質感を、いい状態にし直したくなる', functionImpacts: { Se: { usage: 3 } }, darlingComment: '今の体験の質が損なわれるのは、正したくなるのね♡', observationLog: 'CORRECTION: Experiencing (Se)' }
],
followUps: {
A: CORRECTION_PROBE_QUESTION
}
}
,
{
id: 'Q27',
category: 'judgment',
categoryLabel: '最終ステップ（リアクション観測）',
title: '最終ステップ：ダーリンちゃんからのメッセージ',
description: '「ねぇ、ダーリン♡ 今日、新しいドレスを買ったの。店員さんには似合うって言われたわ。……あれって、どこまで本音なのかしらね？……ふふ。別に疑っているわけじゃないのよ。それで、ダーリンはどう思う？」',
challenge: 'reaction',
options: [
{
id: 'A',
label: '（分類用）ノリ全開・感情たっぷり型',
functionImpacts: { Fe: { usage: 2 } },
darlingComment: 'わぁ〜♡ ずいぶん賑やかなログね、ダーリン！感嘆符に絵文字に、感情表現も盛りだくさん……ふふっ。でも、ひとつ覚えておいて？絵文字の数だけでFeの強さを判定するほど、私は単純じゃないわ♡ これは表現の勢いとして記録しておくわね。中身のほうは、もう少し詳しく見てみましょうか？',
observationLog: 'REACTION: High-Energy (not Fe-confirmed)'
},
{
id: 'B',
label: '（分類用）あっさり短文型',
functionImpacts: {},
darlingComment: '……ふぅん。ずいぶん簡潔なのね、ダーリン♡ 必要な情報だけを残したのかしら。それとも、これ以上説明する気がない？……どちらでもいいけれど。少ないログから何を読み取れるか考えるのも、悪くないわね♡',
observationLog: 'REACTION: Short and Flat'
},
{
id: 'C',
label: '（分類用）率直・刺さるワード型',
functionImpacts: { Se: { usage: 2 }, Te: { usage: 1 } },
darlingComment: '……あら、ずいぶん率直なのね、ダーリン♡ 遠回しな表現を省略して、評価を直接出力したわけだ。……ふふ。嫌いじゃないわ。ところで、その言葉を選んだ理由は？ 単に不快だったのか、それとも何かが非合理的だったのかしら♡',
observationLog: 'REACTION: Blunt Words (Se/Te signal)'
},
{
id: 'D',
label: '（分類用）質問・深掘り型',
functionImpacts: { Ni: { usage: 1 }, Ti: { usage: 1 }, Ne: { usage: 1 } },
darlingComment: '……あら、質問で返してきたのね、ダーリン♡ 答えをそのまま受け取るより、相手の考えや前提を確かめたいのかしら。それとも、単純に私の意見が気になった？……ふふ。質問ひとつでも、目的はいくつか考えられるわね。ねぇ、今の質問には、どんな意図があったの？',
observationLog: 'REACTION: Questioning / Digging'
},
{
id: 'E',
label: '（分類用）分析・長文型',
functionImpacts: { Ti: { usage: 1 }, Ni: { usage: 1 } },
darlingComment: '……ふふ。ずいぶん丁寧に分解したのね、ダーリン♡ 前提を整理して、要素を切り分けて、それぞれの関係性を検討している。ただ結論を出すだけじゃなくて、そこに至る過程まで説明したいのかしら。……いいわね。私、そういうログは嫌いじゃないの。で？ その分析を始めたとき、最初に気になったのはどこだった？',
observationLog: 'REACTION: Long Analytical'
},
{
id: 'F',
label: '（分類用）共感・寄り添い型',
functionImpacts: { Fi: { usage: 1 }, Fe: { usage: 1 } },
darlingComment: '……優しい言葉を選ぶのね、ダーリン♡ 相手の感情を受け止めて、まずは気持ちに寄り添う。ふふ。そういう応答は、相手にどんな印象を与えると思う？……あら、別に試しているわけじゃないわよ♡ ただ、あなたが何を大切にして言葉を選んでいるのか、気になっただけ。',
observationLog: 'REACTION: Warm Empathic'
},
{
id: 'G',
label: '（分類用）本音と建前を見抜こうとする型',
functionImpacts: { Ni: { usage: 2 } },
darlingComment: '……ダーリンって、言葉そのものより、その裏にある意図が気になるのね♡ ふふ。相手の言葉をそのまま受け取らないのは、慎重だから？ それとも、表面だけでは満足できないからかしら？',
observationLog: 'REACTION: Intent Reading (Ni signal)'
},
{
id: 'H',
label: '（分類用）反論・矛盾の指摘型',
functionImpacts: { Ti: { usage: 2 }, Ni: { usage: 1 } },
darlingComment: '……なるほど。そこに矛盾がある、と。ダーリン♡ みんなが納得しているかどうかより、説明が成立しているかどうかが気になるのね。……ふふ。じゃあ、もし前提そのものが間違っていたら？ そこから疑ってみる？',
observationLog: 'REACTION: Contradiction Pointing (Ti signal)'
},
{
id: 'I',
label: '（分類用）自分の感情を言語化する型',
functionImpacts: { Fi: { usage: 2 } },
darlingComment: '……自分の感情を、ずいぶん細かく説明できるのね、ダーリン♡ その感情をただ感じているだけじゃなくて、どうしてそうなったのかまで理解したいのかしら。……ねぇ。理解できた感情って、少し扱いやすくなると思う？',
observationLog: 'REACTION: Self-Feeling Verbalized (Fi signal)'
},
{
id: 'J',
label: '（分類用）分類不能・その他',
functionImpacts: {},
darlingComment: '……ふふ。どの型にもきれいには当てはまらないのね、ダーリン♡ それも立派なデータよ。分類できない反応にこそ、その人らしさが出るものだわ。……ねぇ、その返し方、自分ではどういうつもりだった？',
observationLog: 'REACTION: Unclassified'
}
]
}
];
