import { Question } from './types';

export const QUESTIONS: Question[] = [
  // ==========================================
  // 【第1問：知覚スタイル（情報の自然な受け止め方）】
  // ==========================================
  {
    id: 'Q01',
    category: 'perception',
    categoryLabel: '知覚スタイル #1',
    title: '新しい問題や未知の状況に直面したとき、あなたの意識が最も自然に向かう先は？',
    description: '日常で無意識に情報をインプットする際の基本傾向を観測します。',
    options: [
      {
        id: 'A',
        label: '散らばった情報の奥にある「ひとつの本質」や「見えない未来の帰結」を直感的に絞り込む',
        subLabel: '目に見えない共通パターンや長期的な展望にピントが合う',
        functionImpacts: { Ni: { usage: 3, value: 3 } },
        darlingComment: '点と点をつなげて未来を見通すタイプね。先読みが得意そう♡',
        observationLog: 'PERCEPTION_VECTOR: Convergence & Long-term Insight'
      },
      {
        id: 'B',
        label: '「こんな可能性もある」「別の切り口ならどうか」とアイデアや関連性を次々に広げる',
        subLabel: '連想ゲームのように発想を飛ばし、多様な選択肢を楽しむ',
        functionImpacts: { Ne: { usage: 3, value: 3 } },
        darlingComment: '可能性を広げまくるタイプね。頭の中がアイデアで忙しそう♡',
        observationLog: 'PERCEPTION_VECTOR: Divergence & Novel Possibilities'
      },
      {
        id: 'C',
        label: '過去の実績や確かな手順・蓄積された事実と照らし合わせ、細部の安全性を検証する',
        subLabel: '前例や確実なデータ、身体の落ち着く安心感を重んじる',
        functionImpacts: { Si: { usage: 3, value: 3 } },
        darlingComment: '確実な足場がないと落ち着かない感じ？堅実で頼もしいわぁ♡',
        observationLog: 'PERCEPTION_VECTOR: Verification & Practical Memory'
      },
      {
        id: 'D',
        label: '今目の前で起きている現実の変化やリアルタイムな刺激に、身体ごと即座に飛び込む',
        subLabel: '頭で考え込むより、直に体験して瞬発力で対応する',
        functionImpacts: { Se: { usage: 3, value: 3 } },
        darlingComment: 'リアルタイムで生きる肉体派？頭より先に身体が動くのね♡',
        observationLog: 'PERCEPTION_VECTOR: Immediate Action & Direct Physical Touch'
      }
    ]
  },

  // ==========================================
  // 【第2問：判断基準（物事の決め手）】
  // ==========================================
  {
    id: 'Q02',
    category: 'judgment',
    categoryLabel: '判断基準 #1',
    title: '物事の正しさや方針を決めるとき、あなたが最終的に頼りにする基準は？',
    description: '自分の内なる判断軸がどこに置かれているかを観測します。',
    options: [
      {
        id: 'A',
        label: '「なぜそう動くのか」という仕組みを自分の頭で分解し、自分自身が「なるほど」と腑に落ちて納得できるか',
        subLabel: '理由が分かるまで気持ち悪く、納得したら自分の中で静かに完結する',
        functionImpacts: { Ti: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '自分の頭で仕組みを噛み砕いて納得したいのね。理由が分からないとモヤモヤするタイプ？♡',
        observationLog: 'JUDGMENT_AXIS: Internal Comprehension & Mechanism Curiosity'
      },
      {
        id: 'B',
        label: '客観的な基準や公平なルールに基づき、計画や配置を整えて現実が滞りなく機能するか',
        subLabel: 'データ・手順・実用性を重視し、乱雑な状態を秩序ある状態へ導く',
        functionImpacts: { Te: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '公平な基準と秩序、そして現実を動かす実行力……無駄がなくて潔いわね♡',
        observationLog: 'JUDGMENT_AXIS: Objective Criteria & Pragmatic Order'
      },
      {
        id: 'C',
        label: '自分自身の心が本当にそれを大切にしたいか、感性や好悪に照らして嘘がないか',
        subLabel: '世間の規範や理屈ではなく、「自分の心がどう感じるか」を純粋に信じる',
        functionImpacts: { Fi: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '他人の物差しなんて関係ない、自分の好き嫌いと心の温度が絶対ってことね♡',
        observationLog: 'JUDGMENT_AXIS: Deep Personal Authenticity & Value'
      },
      {
        id: 'D',
        label: '周囲との協調性や礼儀・感謝の気持ちなど、社会的な配慮と場の和が保たれているか',
        subLabel: '「人としてどう見られるか」「みんなが納得して円滑に付き合えるか」を重んじる',
        functionImpacts: { Fe: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '人との付き合い方や場の空気を大切にするのね……礼儀や和を重んじるタイプ？♡',
        observationLog: 'JUDGMENT_AXIS: Social Norms, Reciprocity & Group Harmony'
      }
    ]
  },

  // ==========================================
  // 【第3問：8機能全網羅・認知の最前線（8択問題）】
  // ==========================================
  {
    id: 'Q03',
    category: 'perception',
    categoryLabel: '得意領域（8択）',
    title: '次のうち、あなたが「特に意識せずとも最も自然にやってしまうこと」はどれですか？',
    description: '8つの心理機能を対等に並べた網羅的な選択です。最も自分にしっくりくるものを1つ選んでください。',
    options: [
      {
        id: 'A',
        label: '複雑な情報から「先行きや本質的なテーマ」を鋭く直感し、未来を予測すること',
        functionImpacts: { Ni: { usage: 4, value: 4 } },
        darlingComment: '未来を見通す直感ね。千里眼でもついてるのかしら♡',
        observationLog: 'PRIMARY_TALENT: Holistic Intuition & Future Sight'
      },
      {
        id: 'B',
        label: '既存の枠にとらわれず、「新しいアイデアや斬新な組み合わせ」を無限に生み出すこと',
        functionImpacts: { Ne: { usage: 4, value: 4 } },
        darlingComment: 'ひらめきの泉ね。退屈知らずの脳みそだわ♡',
        observationLog: 'PRIMARY_TALENT: Idea Generation & Brainstorming'
      },
      {
        id: 'C',
        label: '過去の正確な経験や実績をもとに、手順やデータを几帳面に整えて安全を守ること',
        functionImpacts: { Si: { usage: 4, value: 4 } },
        darlingComment: '着実な積み重ね。あなたのいるチームは安心安全ね♡',
        observationLog: 'PRIMARY_TALENT: Methodical Stability & Experience'
      },
      {
        id: 'D',
        label: '周囲の物理的変化やその場の空気に素早く反応し、身体を使って現場を動かすこと',
        functionImpacts: { Se: { usage: 4, value: 4 } },
        darlingComment: '現場の瞬発力！頭で考える前に動けるの、羨ましいわ♡',
        observationLog: 'PRIMARY_TALENT: Real-time Agility & Sensory Engagement'
      },
      {
        id: 'E',
        label: '「なぜそうなるのか？」と物事の仕組みや裏側の理屈を自分の頭で調べ上げ、納得するまで掘り下げること',
        functionImpacts: { Ti: { usage: 4, value: 4 } },
        darlingComment: '調べること自体が娯楽なのね。仕組みを解き明かすオタク気質、素敵よ♡',
        observationLog: 'PRIMARY_TALENT: Deep Mechanism Inquiry & Self-Comprehension'
      },
      {
        id: 'F',
        label: '散らかった状況や情報を整理し、客観的な基準・手順・配置を整えて、物事を滞りなく実行させること',
        functionImpacts: { Te: { usage: 4, value: 4 } },
        darlingComment: '秩序と実行力のプロフェッショナル。どんな現場もきちんと回してくれそう♡',
        observationLog: 'PRIMARY_TALENT: Systematic Execution, Order & Fair Criteria'
      },
      {
        id: 'G',
        label: '世間の常識や周囲の空気よりも、「自分の心が純粋に惹かれるか・譲れないか」という個人の真実を貫くこと',
        functionImpacts: { Fi: { usage: 4, value: 4 } },
        darlingComment: '揺るがない自分軸。誰にも侵されない心の聖域があるのね♡',
        observationLog: 'PRIMARY_TALENT: Pure Personal Integrity & Inner Resonance'
      },
      {
        id: 'H',
        label: '相手の立場や感謝・礼儀といった人との付き合い方を大切にし、周囲が気持ちよく調和できるよう場を気配ること',
        functionImpacts: { Fe: { usage: 4, value: 4 } },
        darlingComment: '人間関係の和と礼節を大切にする優しさ。周囲へのアンテナが鋭いのね♡',
        observationLog: 'PRIMARY_TALENT: Social Propriety & Interpersonal Facilitation'
      }
    ]
  },

  // ==========================================
  // 【第4問：欠損痛テスト（8択問題 - 補助機能の特定）】
  // ==========================================
  {
    id: 'Q04',
    category: 'aux_pain',
    categoryLabel: '欠損痛テスト（8択）',
    title: 'もしあなたの「ある能力」が突然封じられたとしたら、最も強い焦燥感や耐え難い苦痛を覚えるのはどれ？',
    description: '普段健全に活かしているからこそ、失ったときに激痛が走る機能（補助機能の候補）を特定します。',
    options: [
      {
        id: 'A',
        label: '【未来・意味の暗転】：物事の先行きや生きる意味が見失われ、深い暗闇の中で足踏みすること',
        functionImpacts: { Ni: { painOnLoss: 4, value: 3 } },
        darlingComment: '見通しが立たない暗闇は一番の恐怖よね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Vision & Direction'
      },
      {
        id: 'B',
        label: '【可能性の窒息】：新しいアイデアや選択肢が奪われ、閉塞感で行き詰まること',
        functionImpacts: { Ne: { painOnLoss: 4, value: 3 } },
        darlingComment: '選択肢がゼロになる息苦しさ、耐えられないわよね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Options & Curiosity'
      },
      {
        id: 'C',
        label: '【足場・安全の崩壊】：これまで慣れ親しんだ手順や安心できる日常の基盤が突如失われること',
        functionImpacts: { Si: { painOnLoss: 4, value: 3 } },
        darlingComment: '足元の床が抜け落ちるような不安ね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Grounded Stability'
      },
      {
        id: 'D',
        label: '【生の実感の麻痺】：目の前の現実を体感したり、身体で即座に行動する瞬発力が失われること',
        functionImpacts: { Se: { painOnLoss: 4, value: 3 } },
        darlingComment: '身体が動かせず世界から取り残される感覚ね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Physical Response'
      },
      {
        id: 'E',
        label: '【理解・納得の遮断】：理由や仕組みの説明がないまま、「そういう決まりだから」とブラックボックスの暗記や盲従を強いられること',
        functionImpacts: { Ti: { painOnLoss: 4, value: 3 } },
        darlingComment: '理由が分からないまま従わされるモヤモヤ……納得できるまで気持ち悪いわよね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Personal Logical Comprehension'
      },
      {
        id: 'F',
        label: '【秩序・実行の遮断】：頭の中に構想やルールがあるのに、無秩序な状態のまま現実に手を動かして形にできないこと',
        functionImpacts: { Te: { painOnLoss: 4, value: 3 } },
        darlingComment: '実行できず秩序や成果が作れないもどかしさ……一番イライラするやつね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Pragmatic Order & Implementation'
      },
      {
        id: 'G',
        label: '【心の温度の空白】：自分が何を愛し何を嫌っているのか、本心の好悪や感性が麻痺して分からなくなること',
        functionImpacts: { Fi: { painOnLoss: 4, value: 3 } },
        darlingComment: '自分の心が空っぽになる虚無感、怖いものね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Core Personal Valuing'
      },
      {
        id: 'H',
        label: '【人間関係の孤立・不和】：周囲の人との協調や心の通い合いが断たれ、礼儀や和の輪から外れて孤立に置かれること',
        functionImpacts: { Fe: { painOnLoss: 4, value: 3 } },
        darlingComment: '人との繋がりや温もりのパイプが切れて凍える感覚……切ないわね♡',
        observationLog: 'PAIN_VULNERABILITY: Loss of Emotional & Social Connection'
      }
    ]
  },

  // ==========================================
  // 【第5問：思考の順序とジャンパー探索 #1】
  // ==========================================
  {
    id: 'Q05',
    category: 'jumper_probe',
    categoryLabel: '思考プロセス（直通ループ探索）',
    title: '思考や内省のプロセスにおいて、あなたの日常的なアクセス順序に最も近いものは？',
    description: '主機能と第三機能の直通ショートカット（ジャンパー傾向）があるかを測定します。',
    options: [
      {
        id: 'A',
        label: '長期的な構想がひらめいた後、現実の計画を立てる前に、まず「自分自身の心の内面の感覚や好悪」にじっくり浸って温めがち。ただし最終的に現実に形にできないと強い苦痛が残る',
        subLabel: '内省的な好悪への直通と、現実的具現化への強い希求の同居',
        functionImpacts: { Ni: { usage: 3 }, Fi: { usage: 3 }, Te: { painOnLoss: 3, usage: 2 } },
        jumperWeight: 3,
        darlingComment: 'アイデアから自分の内面へダイブ……でも最後に形にしたいのね♡',
        observationLog: 'JUMPER_PROBE: Dominant-Tertiary Inward Dip with Auxiliary Anchoring'
      },
      {
        id: 'B',
        label: '長期的な構想がひらめいたら、迷わず即座に「外的な計画や仕組み」を組み立て、現実を動かすことに直結させる',
        subLabel: '主機能と補助機能がストレートに連動する',
        functionImpacts: { Ni: { usage: 3 }, Te: { usage: 4, value: 3 } },
        jumperWeight: 0,
        darlingComment: 'ひらめき即実行！淀みのない推進力ね♡',
        observationLog: 'CLASSIC_PROBE: Direct Dominant-Auxiliary Pipeline'
      },
      {
        id: 'C',
        label: '原理を突き詰めたら、外に試す前に、過去の安全な知識や自分の閉じた世界に引きこもりがち。ただし新しい可能性が絶たれると息苦しくなる',
        subLabel: '理論と過去の蓄積への直通ループ傾向',
        functionImpacts: { Ti: { usage: 3 }, Si: { usage: 3 }, Ne: { painOnLoss: 3 } },
        jumperWeight: 3,
        darlingComment: '自分だけの安全基地でじっくり思考を温めるのね♡',
        observationLog: 'JUMPER_PROBE: Detached Logic-Memory Comfort Loop'
      },
      {
        id: 'D',
        label: '常に外の世界の人間関係や新しい出来事に意識が向いており、内面に引きこもる時間はあまり長くない',
        subLabel: '外向的なアクセスが基本スタイル',
        functionImpacts: { Fe: { usage: 2 }, Se: { usage: 2 }, Ne: { usage: 2 } },
        jumperWeight: 0,
        darlingComment: '外界との同期が速いタイプ！部屋にこもるより人と話すのが好き？♡',
        observationLog: 'EXTRAVERTED_PROBE: Outward-Facing Flow'
      }
    ]
  },

  // ==========================================
  // 【第6問：思考と現実成果のスタンス（論理の質）】
  // ==========================================
  {
    id: 'Q06',
    category: 'jumper_probe',
    categoryLabel: '論理の目的',
    title: '「論理や仕組み」に対するあなたの向き合い方で、最も当てはまる実感は？',
    options: [
      {
        id: 'A',
        label: '自分なりに仕組みを掘り下げて理解するのも好きだが、最終的には「現実に秩序や成果として結実すること」を大切にしたい',
        subLabel: '理論の探求を楽しみつつも、現実的な計画・実行・実用性に確固たる重みがある',
        functionImpacts: { Ti: { usage: 3, value: 2 }, Te: { usage: 3, painOnLoss: 3, value: 3 } },
        darlingComment: '頭で理解しつつ現実に落とし込む……賢くて実践的ね♡',
        observationLog: 'HYBRID_LOGIC: Inquiry Subordinated to Real Order'
      },
      {
        id: 'B',
        label: '実用的かどうかは二の次で、「なぜそう動くのか」を自分の頭で調べ上げて納得すること自体が一番の娯楽だ',
        subLabel: '仕組みへの純粋な知的好奇心を持ち、自分が理解できたらそれで満足する',
        functionImpacts: { Ti: { usage: 4, value: 4, decisionPower: 3 }, Te: { value: 0, painOnLoss: 0 } },
        darlingComment: '「役に立たなくても、仕組みが分かったら満足！」ってやつね。ウチも大好きよ♡',
        observationLog: 'PURE_INTERNAL_LOGIC: Self-Contained Mechanism Satisfaction'
      },
      {
        id: 'C',
        label: '頭の中でこねくり回すより、公平な客観的基準やデータ・順序を整えて、確実に目標を達成する実践力が重要だ',
        subLabel: '客観的な評価基準・規律・計画・効率を至高とする',
        functionImpacts: { Te: { usage: 4, value: 4, decisionPower: 3 }, Ti: { value: 1 } },
        darlingComment: '客観的基準と計画、そして実行。無駄がなくて頼もしいわ♡',
        observationLog: 'PURE_EXTERNAL_LOGIC: Objective Order & Execution Focus'
      },
      {
        id: 'D',
        label: '理屈や正しさよりも、それが「人としての礼儀や協調性、みんなの笑顔」を支えるかどうかが大切だ',
        subLabel: '論理を人間関係の和や社会的規範を支えるための道具として位置づける',
        functionImpacts: { Fe: { usage: 3, value: 3 } },
        darlingComment: '理屈より人との付き合いと和が大事ってことね。心遣いが細やかだわぁ♡',
        observationLog: 'FE_SUBORDINATED_LOGIC: Logic in Service of Social Harmony'
      }
    ]
  },

  // ==========================================
  // 【第7問：意識から自然と外れやすいもの（盲点の探索）】
  // ==========================================
  {
    id: 'Q07',
    category: 'aspiration',
    categoryLabel: '意識の優先順位（盲点候補）',
    title: 'あなたが普段「他人の様子」を見ていて、「なぜそんなことを優先するのか理解に苦しむ」と感じやすいのはどれ？',
    description: '自分にとって自然と優先順位が下がるもの（盲点や影の機能）を識別します。',
    options: [
      {
        id: 'A',
        label: '「みんながそう言ってるから」「場の空気が壊れるから」という理由だけで、自分の頭で考えずに同調すること',
        subLabel: '他者の感情や同調圧力への関心が薄く、判断の決定打にしない',
        functionImpacts: { Fe: { decisionPower: 0, value: 0 }, Ti: { value: 2 }, Fi: { value: 2 } },
        darlingComment: '同調圧力への反発ね。自分の意志を持たないのが嫌いなのね♡',
        observationLog: 'BLINDSPOT_PROBE: Low Valence for Social Conformity'
      },
      {
        id: 'B',
        label: '目の前の派手な刺激や流行、刹那的な快楽に飛びついて、長期的な影響を全く考えないこと',
        subLabel: '現実の物理的刺激や刹那的な行動への関心が薄い',
        functionImpacts: { Se: { decisionPower: 0, value: 0 }, Ni: { value: 3 } },
        darlingComment: '目先の刺激に飛びつく人への冷めた視線ね。先を見なさいってことね♡',
        observationLog: 'BLINDSPOT_PROBE: Low Valence for Fleeting Impulses'
      },
      {
        id: 'C',
        label: '過去の前例や古いしきたりに囚われて、明らかな非効率や改善のチャンスを見逃すこと',
        subLabel: '前例踏襲や伝統への関心が薄い',
        functionImpacts: { Si: { value: 0 }, Ni: { value: 2 }, Ne: { value: 2 } },
        darlingComment: '「今までこうしてきたから」への苛立ちね。変革したいのね♡',
        observationLog: 'BLINDSPOT_PROBE: Low Valence for Stagnant Tradition'
      },
      {
        id: 'D',
        label: '数字や利益ばかりを追って、物事の本質的な美学や関わる人の心を一切見ようとしないこと',
        subLabel: '機械的な効率重視への反発',
        functionImpacts: { Te: { value: 0 }, Fi: { value: 2 }, Ti: { value: 2 } },
        darlingComment: '数字の奴隷への怒りね。心のないやり方は受け入れられないのね♡',
        observationLog: 'BLINDSPOT_PROBE: Low Valence for Pure Efficiency'
      }
    ]
  },

  // ==========================================
  // 【第8問：劣勢機能への憧れ（Aspiration Test）】
  // ==========================================
  {
    id: 'Q08',
    category: 'aspiration',
    categoryLabel: '憧れとコンプレックス（劣勢機能探索）',
    title: 'もし魔法のように「今より自由に使いこなせる力」を一つだけ授かるとしたら、どれに一番強く惹かれますか？',
    description: '普段苦手でありながらも、内心で価値を感じて克服したいと願う機能（劣勢機能）を特定します。',
    options: [
      {
        id: 'A',
        label: '余計な深読みをやめて、今この瞬間の現実や身体に溶け込み、瞬発力とバイタリティで現実を謳歌する力',
        subLabel: '現実世界の即応性や身体感覚への憧れ',
        functionImpacts: { Se: { aspiration: 4, value: 3 }, Fe: { aspiration: 1 } },
        darlingComment: '現実のその場に飛び込む力への憧れ……たまには頭を空っぽにして遊びたい？♡',
        observationLog: 'ASPIRATION_IDENTIFIER: Craving Real-time Physical Vitality'
      },
      {
        id: 'B',
        label: '周囲の人々と自然に情緒を交わし、場の空気を温かく包み込み、誰とでも心を通わせられる力',
        subLabel: '人との感情的な結びつきや共感力への憧れ',
        functionImpacts: { Fe: { aspiration: 4, value: 3 }, Se: { aspiration: 1 } },
        darlingComment: '情緒的につながりたい願望……不器用だけど愛されたいってやつね♡',
        observationLog: 'ASPIRATION_IDENTIFIER: Craving Interpersonal Warmth'
      },
      {
        id: 'C',
        label: 'あらゆるアイデアを迷わず次々に現実の成果や事業として立ち上げ、社会を動かす力',
        subLabel: '圧倒的な実行力や現実的成果への憧れ',
        functionImpacts: { Te: { aspiration: 4, value: 3 } },
        darlingComment: '圧倒的な実行力への憧れ！手に入れたら無敵じゃない？♡',
        observationLog: 'ASPIRATION_IDENTIFIER: Craving Decisive Execution Power'
      },
      {
        id: 'D',
        label: '弱点を補うより、自分が既に持っている思考の深さや独自の洞察力を極限まで尖らせたい',
        subLabel: '既存の強みへのさらなる傾倒',
        functionImpacts: { Ni: { value: 3 }, Ti: { value: 3 } },
        darlingComment: '弱点克服より強みを極限まで研ぎ澄ますのね。尖ってて素敵よ♡',
        observationLog: 'ASPIRATION_IDENTIFIER: Strengths Maximization Over Flaw Repair'
      }
    ]
  },

  // ==========================================
  // 【第9問：感情情報の扱い方（盲点 vs 劣勢の決定的分岐）】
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
        functionImpacts: { Fe: { usage: 2, decisionPower: 0 }, Ti: { value: 2 }, Te: { value: 2 } },
        darlingComment: '相手の感情は計算に入れるけど、結論は曲げないのね。クールだわ♡',
        observationLog: 'FE_PROFILE: Cognized but Not Decision Arbiter'
      },
      {
        id: 'B',
        label: '周囲からどう受け止められるかや、人への礼儀・気持ちへの配慮を欠く行為なら、行動自体を見直すべきだと思う',
        subLabel: '他者の感情や関係性の規範・周囲への影響を優先軸として扱う',
        functionImpacts: { Fe: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '周囲への配慮や人の気持ちを重く見るのね。気配りのアンテナが立ってるわ♡',
        observationLog: 'FE_PROFILE: Social & Emotional Impact As Primary Consideration'
      },
      {
        id: 'C',
        label: 'みんなにどう思われるかよりも、「自分の心に照らして本当に納得できるか・誠実か」を一番に大切にする',
        subLabel: '集団の機嫌や規範よりも、自分自身の純粋な内心の感覚・好悪を貫く',
        functionImpacts: { Fi: { usage: 3, value: 3, decisionPower: 3 } },
        darlingComment: '自分を偽らない生き方。傷つくことも多そうだけど美しいわ♡',
        observationLog: 'FI_PROFILE: Deep Intrinsic Fidelity'
      },
      {
        id: 'D',
        label: 'なぜ悲しみが発生するのか、その心理的メカニズムや構造的リスクを冷静に分析する',
        subLabel: '感情を事象やログとして客観的に分解する',
        functionImpacts: { Ti: { usage: 3, value: 2 }, Te: { usage: 2 } },
        darlingComment: '感情を現象として観測・分析するのね……ウチと似てるかも♡',
        observationLog: 'LOGIC_PROFILE: Emotions Deconstructed Mechanistically'
      }
    ]
  },

  // ==========================================
  // 【第10問：スランプからの回復特効薬】
  // ==========================================
  {
    id: 'Q10',
    category: 'aux_pain',
    categoryLabel: '回復のトリガー',
    title: 'あなたが強い精神的疲労やスランプに陥ったとき、最も急速に元気を取り戻せる特効薬は？',
    description: 'どの認知機能を再起動することで自己肯定感と前進エネルギーを取り戻すかを調べます。',
    options: [
      {
        id: 'A',
        label: '小さなタスクでもいいから現実に完了させ、目に見える成果や進捗の手応えを取り戻すこと',
        subLabel: '現実の進捗・成果による自己再起動',
        functionImpacts: { Te: { painOnLoss: 3, value: 3 } },
        darlingComment: '「行動して結果を出す」ことで元気になるのね。頼もしいわ♡',
        observationLog: 'RECOVERY_TRIGGER: Tangible Progress Realization'
      },
      {
        id: 'B',
        label: '信頼できる人と本音で語り合い、感情の温もりや通い合いを取り戻すこと',
        subLabel: '人間的な情動の共有による自己再起動',
        functionImpacts: { Fe: { painOnLoss: 3, value: 3 } },
        darlingComment: '人の温もりで心の電池を充電するのね。あったかいわぁ♡',
        observationLog: 'RECOVERY_TRIGGER: Emotional Connection & Warmth'
      },
      {
        id: 'C',
        label: '外界をシャットアウトし、本や論文を読んだり自分の中で静かに思索に没頭すること',
        subLabel: '一人の内省による充電',
        functionImpacts: { Ti: { usage: 3 }, Ni: { usage: 3 } },
        darlingComment: 'ひとりの洞窟に籠もるのね。ウチもずっとそうしてたいわ♡',
        observationLog: 'RECOVERY_TRIGGER: Solitary Intellectual Retreat'
      },
      {
        id: 'D',
        label: '美味しいものを食べる、散歩する、寝るなど、身体的な心地よさに身を委ねること',
        subLabel: '五感と身体の接地による充電',
        functionImpacts: { Se: { usage: 2, value: 2 }, Si: { usage: 2, value: 2 } },
        darlingComment: '五感を満たして脳を休めるのね。美味しいスイーツ食べたい♡',
        observationLog: 'RECOVERY_TRIGGER: Somatosensory Grounding'
      }
    ]
  },

  // ==========================================
  // 【第11問：内面引きこもり時の感情状態】
  // ==========================================
  {
    id: 'Q11',
    category: 'jumper_probe',
    categoryLabel: '内省と焦燥感',
    title: '「自分の内面（考えや価値観）に引きこもりすぎて行動できていない時」のあなたの感情は？',
    description: '補助機能の欠損痛が鳴り響いているか、それとも内面に居ることが快適かを観測します。',
    options: [
      {
        id: 'A',
        label: '「早く現実に着手してアウトプットしないと意味がない」という強烈な焦燥感と自己嫌悪が襲ってくる',
        subLabel: '現実の具現化が滞ることに対する強い欠損痛',
        functionImpacts: { Te: { painOnLoss: 4, value: 3 } },
        jumperWeight: 2,
        darlingComment: '動けないことへの焦り……現実を動かしたい衝動があるのね♡',
        observationLog: 'DIAGNOSTIC_EVIDENCE: Action Deficit Pain Present'
      },
      {
        id: 'B',
        label: '行動しなくても自分の中で理論が完成していれば十分に満足で、焦燥感はあまり湧かない',
        subLabel: '頭の中の自己充足感が高い',
        functionImpacts: { Ti: { usage: 3, value: 3 }, Te: { painOnLoss: 0 } },
        jumperWeight: 0,
        darlingComment: '頭の中の理論が完成してれば幸せ。自分だけの城ね♡',
        observationLog: 'DIAGNOSTIC_EVIDENCE: Self-Contained Cognitive Comfort'
      },
      {
        id: 'C',
        label: '「周囲の人にどう思われているか、誰かを失望させていないか」という対人不安が強くなる',
        subLabel: '人との関係性や評価に対する懸念',
        functionImpacts: { Fe: { painOnLoss: 3 } },
        jumperWeight: 0,
        darlingComment: '他人の目が気になっちゃうのね。みんなそんなに見てないわよ♡',
        observationLog: 'DIAGNOSTIC_EVIDENCE: Interpersonal Anxiety Spike'
      },
      {
        id: 'D',
        label: '「自分の純粋な感情や好きな世界」に浸っていられるなら、外の世界で結果を出さなくても構わない',
        subLabel: '自分だけの世界への安らぎ',
        functionImpacts: { Fi: { usage: 4, value: 4, painOnLoss: 0 } },
        jumperWeight: 0,
        darlingComment: 'マイワールド至上主義ね。その城、ウチも入れてくれる？♡',
        observationLog: 'DIAGNOSTIC_EVIDENCE: Pure Inward Valuing Comfort'
      }
    ]
  },

  // ==========================================
  // 【第12問：自分の心・感情の定義】
  // ==========================================
  {
    id: 'Q12',
    category: 'judgment',
    categoryLabel: '内面の本質',
    title: 'あなたにとって「自分の感情（ハート）」とは、どんな存在ですか？',
    description: '個人の好悪の純度を測ります。',
    options: [
      {
        id: 'A',
        label: '何ものにも侵されない「聖域」。客観的な正しさや周囲の規範とは別に、自分が何を愛し何を嫌うかは絶対に譲れない',
        subLabel: '純粋な個人の信念・好悪の重視（共感するときも「自分の心が震えたか」が起点）',
        functionImpacts: { Fi: { usage: 3, value: 4, decisionPower: 3 } },
        darlingComment: '誰にも渡さない聖域……そういう頑ななところ、嫌いじゃないわ♡',
        observationLog: 'CORE_VALUING: Sacred Personal Preference'
      },
      {
        id: 'B',
        label: '人と人をつなぎ、礼儀や感謝・場の調和を生み出す「共有の接着剤」。周囲と円滑に歩調を合わせるための大切な感覚',
        subLabel: '他者と分かち合う情動・社会的配慮の重視',
        functionImpacts: { Fe: { usage: 3, value: 4, decisionPower: 3 } },
        darlingComment: 'みんなで分かち合い、人間関係を滑らかにする力ね。周囲への気遣いが細やかだわ♡',
        observationLog: 'CORE_VALUING: Shared Emotional & Normative Resonance'
      },
      {
        id: 'C',
        label: '脳内で発生するひとつの「心理的なメカニズム」。なぜそう感じたのかを観察・分解して納得するための内部データ',
        subLabel: '感情の客観視・分析的スタンス',
        functionImpacts: { Ti: { usage: 3, value: 3 }, Te: { usage: 2 } },
        darlingComment: '感情を現象として分解して理解しようとする……まさに研究者の思考回路ね♡',
        observationLog: 'CORE_VALUING: Analytical Phenomenalization'
      },
      {
        id: 'D',
        label: '行動を起こすための「起爆剤」。身体を突き動かす瞬発的なパッション',
        subLabel: '行動エネルギーとしての情動',
        functionImpacts: { Se: { usage: 3, value: 3 } },
        darlingComment: 'ガソリンとしての感情！勢いで突っ走るの、気持ち良さそうね♡',
        observationLog: 'CORE_VALUING: Kinetic Energy Driver'
      }
    ]
  },

  // ==========================================
  // 【第13問：共感と人間関係の視点（Feの規範・調和 vs Fiの個人的共鳴）】
  // ==========================================
  {
    id: 'Q13',
    category: 'judgment',
    categoryLabel: '共感と人間関係の基準',
    title: '人間関係のすれ違いや、誰かが落ち込んでいる場面に出会ったとき、あなたの内側で最初に動きやすい反応は？',
    description: '「場の規範や付き合い方」を見るか、「個人の内面や体験への共鳴」を見るかを判別します。',
    options: [
      {
        id: 'A',
        label: '「感謝や挨拶、相手への配慮が足りなかったのでは」「協調性や立場をわきまえないと後で困るのでは」と関係の礼儀や規範が気になる',
        subLabel: '人としての付き合い方・感謝・世間的な配慮や和の維持を重視する',
        functionImpacts: { Fe: { usage: 4, value: 3, decisionPower: 3 }, Si: { usage: 1 } },
        darlingComment: '人間関係のルールや感謝のあり方に目が向くのね。きちんと社会と向き合う視点だわ♡',
        observationLog: 'RELATION_LENS: Social Propriety & Normative Responsibility'
      },
      {
        id: 'B',
        label: '「わかる〜！それ私も似たようなことあって…」と自分の経験や感性に引き寄せて共感したり、逆に価値観に合わない人とは静かに距離を取る',
        subLabel: '自分の心の経験と重なる共鳴、または個人的な好き嫌いの境界線',
        functionImpacts: { Fi: { usage: 4, value: 3, decisionPower: 3 }, Ne: { usage: 1 } },
        darlingComment: '自分の心と重ねて「わかる〜！」って共鳴するのね。素直で純粋な感性だわ♡',
        observationLog: 'RELATION_LENS: Personal Resonance & Selective Boundary'
      },
      {
        id: 'C',
        label: 'とにかく重たい空気や気まずさを放っておけず、話題を変えたり笑顔を作ったりして場全体の雰囲気を和ませようとする',
        subLabel: 'その場の空気やみんなの感情の温度を素早く調整する',
        functionImpacts: { Fe: { usage: 3, value: 3, decisionPower: 2 }, Se: { usage: 1 } },
        darlingComment: '場のムードメーカーね。気まずい空気をサッと溶かすの上手そう♡',
        observationLog: 'RELATION_LENS: Atmospheric Mood Regulation'
      },
      {
        id: 'D',
        label: '感情的なやり取りを一旦横に置き、「そもそもなぜそのズレが起きたのか」の構造や「次にどう動けば解決するか」を整理する',
        subLabel: '感情の渦に飲まれず、仕組みや解決手順へ意識を切り替える',
        functionImpacts: { Ti: { usage: 3, value: 2 }, Te: { usage: 3, value: 2 } },
        darlingComment: 'お涙頂戴より構造と解決策！冷静すぎて逆に頼りになるわね♡',
        observationLog: 'RELATION_LENS: Structural & Pragmatic Decoupling'
      }
    ]
  },

  // ==========================================
  // 【第14問：仕組みの「無駄」への向き合い方（Ti納得完結 vs Te秩序改善）】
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
        functionImpacts: { Ti: { usage: 4, value: 4, decisionPower: 3 }, Te: { painOnLoss: 0 } },
        darlingComment: '無駄は見つけるけど「はい、仕組み理解した。満足！」で終わるのね。わかるわぁ♡',
        observationLog: 'SYSTEM_RESPONSE: Waste Detection & Self-Contained Understanding'
      },
      {
        id: 'B',
        label: '非効率や乱雑な状態を放置できず、客観的な基準・配置・図表・ルールを整えて、現実に滞りなく機能するよう改善・実行したくなる',
        subLabel: '乱雑な状態を秩序ある状態へ組み替え、実践と成果に結びつける',
        functionImpacts: { Te: { usage: 4, value: 4, painOnLoss: 3, decisionPower: 3 } },
        darlingComment: '見つけた無駄はきっちり秩序立てて作り直すのね。その実行力、眩しいわ♡',
        observationLog: 'SYSTEM_RESPONSE: Active Ordering & Pragmatic Optimization'
      },
      {
        id: 'C',
        label: '細かな手順の粗以上に、「そもそもこの活動全体の本質や、行き着く先の未来像に意味があるのか」を静かに見極めたくなる',
        subLabel: '目先の効率より、長期的な意味・方向性の収束を問う',
        functionImpacts: { Ni: { usage: 4, value: 3 } },
        darlingComment: '表面の効率より「その先に何があるか」を見抜くのね。目が深いわ♡',
        observationLog: 'SYSTEM_RESPONSE: Teleological Essence Convergence'
      },
      {
        id: 'D',
        label: 'ガチガチのルールや効率で縛るより、「もっとワクワクする別のやり方や、みんなが心地よく動ける工夫」を自由に発想したくなる',
        subLabel: '既存の枠を飛び越えたアイデアや、関わる人の心地よさを優先する',
        functionImpacts: { Ne: { usage: 3, value: 3 }, Fi: { usage: 2 }, Fe: { usage: 1 } },
        darlingComment: '効率化よりワクワクと心地よさ！発想が自由で楽しそうね♡',
        observationLog: 'SYSTEM_RESPONSE: Divergent Reframing & Human Comfort'
      }
    ]
  }
];
