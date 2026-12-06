import { MbtiResult } from './types';

export interface NamedColor {
  jaName: string;
  reading: string;
  enName: string;
  rgb: [number, number, number];
}

export interface CognitiveColorProfile {
  eiScore: number; // 0 (I) -> 1 (E)
  snScore: number; // 0 (S) -> 1 (N)
  tfScore: number; // 0 (T) -> 1 (F)
  jpScore: number; // 0 (J) -> 1 (P)
  saturation: number; // 45..92 (%)
  lightness: number; // 32..74 (%)
  hue: number; // 0..360
  hex: string;
  rgb: [number, number, number];
  spectrumColors: string[]; // N型スペクトラム用の複数色
  isSpectrum: boolean; // N型=スペクトラム / S型=単色
  shapeType: 'square' | 'circle'; // J型=四角形 / P型=丸形
  closestColor: NamedColor;
  quadrantLabel: string;
  axisSummary: {
    lightnessLabel: string;
    textureLabel: string;
    hueLabel: string;
    shapeLabel: string;
    saturationLabel: string;
  };
}

// RGBマッチング用の日本の伝統色・デザインカラー辞書
const NAMED_COLORS: NamedColor[] = [
  { jaName: '瑠璃色', reading: 'るりいろ', enName: 'Lapis Lazuli', rgb: [30, 80, 162] },
  { jaName: '群青色', reading: 'ぐんじょういろ', enName: 'Ultramarine', rgb: [45, 75, 185] },
  { jaName: '青藍', reading: 'せいらん', enName: 'Deep Indigo', rgb: [24, 52, 110] },
  { jaName: '濃藍', reading: 'こいあい', enName: 'Midnight Blue', rgb: [18, 36, 78] },
  { jaName: '空色', reading: 'そらいろ', enName: 'Sky Blue', rgb: [115, 185, 245] },
  { jaName: '浅葱色', reading: 'あさぎいろ', enName: 'Pale Cyan', rgb: [72, 168, 200] },
  { jaName: '蒼碧', reading: 'そうへき', enName: 'Cerulean Teal', rgb: [38, 130, 168] },
  { jaName: '深緑', reading: 'ふかみどり', enName: 'Forest Green', rgb: [26, 98, 66] },
  { jaName: '翡翠色', reading: 'ひすいいろ', enName: 'Jade Green', rgb: [56, 168, 124] },
  { jaName: '若竹色', reading: 'わかたけいろ', enName: 'Bamboo Green', rgb: [104, 196, 138] },
  { jaName: '萌葱色', reading: 'もえぎいろ', enName: 'Spring Mint', rgb: [92, 184, 112] },
  { jaName: '深紫', reading: 'こきむらさき', enName: 'Royal Purple', rgb: [74, 34, 112] },
  { jaName: '江戸紫', reading: 'えどむらさき', enName: 'Edo Violet', rgb: [108, 58, 152] },
  { jaName: '菫色', reading: 'すみれいろ', enName: 'Violet', rgb: [116, 82, 208] },
  { jaName: '藤紫', reading: 'ふじむらさき', enName: 'Wisteria Purple', rgb: [158, 124, 224] },
  { jaName: '紅藤', reading: 'べにふじ', enName: 'Orchid Lilac', rgb: [184, 122, 208] },
  { jaName: '菖蒲色', reading: 'しょうぶいろ', enName: 'Iris Magenta', rgb: [168, 68, 166] },
  { jaName: '京紫', reading: 'きょうむらさき', enName: 'Kyoto Plum', rgb: [134, 46, 126] },
  { jaName: '牡丹色', reading: 'ぼたんいろ', enName: 'Peony Pink', rgb: [216, 62, 138] },
  { jaName: '薔薇色', reading: 'ばらいろ', enName: 'Rose Crimson', rgb: [224, 68, 108] },
  { jaName: '紅色', reading: 'くれないいろ', enName: 'Crimson Red', rgb: [198, 38, 72] },
  { jaName: '茜色', reading: 'あかねいろ', enName: 'Madder Red', rgb: [168, 34, 58] },
  { jaName: '臙脂色', reading: 'えんじいろ', enName: 'Deep Carmine', rgb: [132, 26, 52] },
  { jaName: '桜色', reading: 'さくらいろ', enName: 'Sakura Pink', rgb: [244, 164, 194] },
  { jaName: '桃色', reading: 'ももいろ', enName: 'Peach Pink', rgb: [238, 128, 160] },
  { jaName: '珊瑚色', reading: 'さんごいろ', enName: 'Coral Rose', rgb: [238, 114, 118] },
  { jaName: '朱色', reading: 'しゅいろ', enName: 'Vermilion', rgb: [224, 82, 68] },
  { jaName: '山吹色', reading: 'やまぶきいろ', enName: 'Golden Amber', rgb: [232, 174, 48] },
  { jaName: '菜の花色', reading: 'なのはないろ', enName: 'Canola Yellow', rgb: [240, 212, 74] },
  { jaName: '鬱金色', reading: 'うこんいろ', enName: 'Turmeric Gold', rgb: [214, 162, 42] },
  { jaName: '柑子色', reading: 'こうじいろ', enName: 'Mandarin Gold', rgb: [236, 146, 68] },
  { jaName: '黄蘗色', reading: 'きはだいろ', enName: 'Citrus Lime', rgb: [216, 214, 78] },
  { jaName: '藍鉄色', reading: 'あいてついろ', enName: 'Iron Indigo', rgb: [42, 68, 86] },
  { jaName: '青竹色', reading: 'あおたけいろ', enName: 'Blue Bamboo', rgb: [64, 148, 148] },
  { jaName: '銀鼠', reading: 'ぎんねず', enName: 'Silver Slate', rgb: [152, 158, 174] },
  { jaName: '藤鼠', reading: 'ふじねず', enName: 'Lavender Gray', rgb: [148, 134, 172] },
  { jaName: '梅紫', reading: 'うめむらさき', enName: 'Plum Berry', rgb: [158, 58, 114] },
  { jaName: '紫紺', reading: 'しこん', enName: 'Dark Amethyst', rgb: [64, 34, 96] }
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let rPrime = 0;
  let gPrime = 0;
  let bPrime = 0;

  if (h >= 0 && h < 60) {
    rPrime = c; gPrime = x; bPrime = 0;
  } else if (h >= 60 && h < 120) {
    rPrime = x; gPrime = c; bPrime = 0;
  } else if (h >= 120 && h < 180) {
    rPrime = 0; gPrime = c; bPrime = x;
  } else if (h >= 180 && h < 240) {
    rPrime = 0; gPrime = x; bPrime = c;
  } else if (h >= 240 && h < 300) {
    rPrime = x; gPrime = 0; bPrime = c;
  } else {
    rPrime = c; gPrime = 0; bPrime = x;
  }

  return [
    Math.round((rPrime + m) * 255),
    Math.round((gPrime + m) * 255),
    Math.round((bPrime + m) * 255)
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clamp(n, 0, 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function findClosestNamedColor(rgb: [number, number, number]): NamedColor {
  let best = NAMED_COLORS[0];
  let bestDist = Infinity;

  for (const candidate of NAMED_COLORS) {
    const dr = rgb[0] - candidate.rgb[0];
    const dg = rgb[1] - candidate.rgb[1];
    const db = rgb[2] - candidate.rgb[2];
    // 知覚に近い重み付き距離
    const dist = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
    if (dist < bestDist) {
      bestDist = dist;
      best = candidate;
    }
  }
  return best;
}

/**
 * 8機能プロフィールとMBTI結果からリトマス×マンセル認知カラーを算出
 */
export function calculateCognitiveColor(result: MbtiResult): CognitiveColorProfile {
  const p = result.profiles;
  const type = result.type;

  const isE = type.startsWith('E');
  const isN = type[1] === 'N';
  const isF = type[2] === 'F';
  const isP = type[3] === 'P';

  // 1. E/I スコア (0=内向I, 1=外向E)
  const eRaw = p.Ne.usage + p.Se.usage + p.Te.usage + p.Fe.usage;
  const iRaw = p.Ni.usage + p.Si.usage + p.Ti.usage + p.Fi.usage;
  const eiRatio = eRaw / Math.max(1, eRaw + iRaw);
  const eiScore = clamp(eiRatio * 0.65 + (isE ? 0.35 : 0.0), 0.08, 0.94);

  // 2. S/N スコア (0=感覚S, 1=直観N)
  const nRaw = p.Ni.usage + p.Ne.usage + p.Ni.value + p.Ne.value;
  const sRaw = p.Si.usage + p.Se.usage + p.Si.value + p.Se.value;
  const snRatio = nRaw / Math.max(1, nRaw + sRaw);
  const snScore = clamp(snRatio * 0.65 + (isN ? 0.35 : 0.0), 0.08, 0.94);

  // 3. T/F スコア (0=思考T, 1=感情F) - リトマス試験紙軸 (青 <-> 紫 <-> 赤)
  const fRaw = p.Fi.usage + p.Fe.usage + p.Fi.value + p.Fe.value + p.Fi.decisionPower + p.Fe.decisionPower;
  const tRaw = p.Ti.usage + p.Te.usage + p.Ti.value + p.Te.value + p.Ti.decisionPower + p.Te.decisionPower;
  const tfRatio = fRaw / Math.max(1, fRaw + tRaw);
  // ジャンパーでTi-FeやNi-Fiが混ざる場合、T型でもF側（紫寄り）に少し寄るのが自然に出る
  const tfScore = clamp(tfRatio * 0.72 + (isF ? 0.28 : 0.0), 0.05, 0.95);

  // 4. J/P スコア (0=判断J, 1=知覚P)
  const pFunctions = p.Ne.usage + p.Se.usage + p.Ti.usage + p.Fi.usage;
  const jFunctions = p.Ni.usage + p.Si.usage + p.Te.usage + p.Fe.usage;
  const jpRatio = pFunctions / Math.max(1, pFunctions + jFunctions);
  const jpScore = clamp(jpRatio * 0.5 + (isP ? 0.45 : 0.05), 0.08, 0.92);

  // 5. 彩度（機能の分化度・健全度/スタック確立度）
  const domScore = p[result.primaryStack.dominant].usage + p[result.primaryStack.dominant].value;
  const infScore = p[result.primaryStack.inferior].usage + p[result.primaryStack.inferior].value;
  const differentiation = clamp((domScore - infScore + 15) / 45, 0, 1);
  const saturation = Math.round(56 + differentiation * 32); // 56% - 88%

  // 6. 明度（外向/内向: I=深みのある落ち着いた明度, E=明るく開放的な明度）
  const lightness = Math.round(36 + eiScore * 30); // 36% - 66%

  // 7. リトマス色相計算:
  // T寄り(tfScore=0) -> 青 215°
  // 中間(tfScore=0.5) -> 紫 275°
  // F寄り(tfScore=1.0) -> 赤/ローズ 342°
  // さらにS/Nのニュアンスで少し色調に個性を加える
  let hue = 215 + tfScore * 127; // 215° (Blue) -> 278° (Purple) -> 342° (Rose Red)
  if (!isN && tfScore < 0.45) {
    // SJは澄んだ青寄り、SPは少しアンバー/ティールニュアンス
    hue = isP ? 196 + tfScore * 90 : 212 + tfScore * 80;
  } else if (!isN && tfScore >= 0.45) {
    // SFは温かなコーラル・ローズ寄り
    hue = 325 + (tfScore - 0.45) * 45;
  }
  hue = Math.round(hue % 360);

  const rgb = hslToRgb(hue, saturation, lightness);
  const hex = rgbToHex(rgb[0], rgb[1], rgb[2]);
  const closestColor = findClosestNamedColor(rgb);

  // N型の場合はスペクトラム・グラデーション用に隣接色相も生成
  const [r1, g1, b1] = hslToRgb((hue + 332) % 360, saturation, clamp(lightness + 4, 30, 76));
  const [r2, g2, b2] = hslToRgb((hue + 28) % 360, saturation, clamp(lightness - 4, 28, 72));
  const spectrumColors = [
    rgbToHex(r1, g1, b1),
    hex,
    rgbToHex(r2, g2, b2)
  ];

  // 4象限ラベル
  let quadrantLabel = '';
  if (isN && !isF) quadrantLabel = 'NT 構想・分析象限（バイオレット系）';
  else if (isN && isF) quadrantLabel = 'NF 共鳴・洞察象限（エメラルド/ローズ系）';
  else if (!isN && !isF) quadrantLabel = 'SJ/SP 現実・実務象限（サファイア/アンバー系）';
  else quadrantLabel = 'SF 情緒・調和象限（コーラル/ピンク系）';

  const tfDiff = Math.abs(tfScore - 0.5);
  const hueLabel =
    tfDiff < 0.14
      ? '思考(青)と感情(赤)が拮抗する【紫色・境界領域】'
      : tfScore < 0.5
        ? '思考(T)寄りの【青〜藍スペクトル】'
        : '感情(F)寄りの【赤〜ローズスペクトル】';

  return {
    eiScore,
    snScore,
    tfScore,
    jpScore,
    saturation,
    lightness,
    hue,
    hex,
    rgb,
    spectrumColors,
    isSpectrum: isN,
    shapeType: isP ? 'circle' : 'square',
    closestColor,
    quadrantLabel,
    axisSummary: {
      lightnessLabel: isE ? `外向(E)寄りの高明度 (${lightness}%)` : `内向(I)寄りの深み明度 (${lightness}%)`,
      textureLabel: isN ? '直観(N)：多層スペクトラム（グラデーション）' : '感覚(S)：単色ソリッド（安定質感）',
      hueLabel,
      shapeLabel: isP ? '知覚(P)：丸形・柔軟な輪郭（○）' : '判断(J)：四角形・構造的な輪郭（□）',
      saturationLabel: `機能分化度・彩度 (${saturation}%)`
    }
  };
}
