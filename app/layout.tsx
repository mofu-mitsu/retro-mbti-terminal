import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'レトロMBTIターミナル',
  description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
  openGraph: {
    title: 'レトロMBTIターミナル',
    description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'レトロMBTIターミナル',
    description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ja">
      <body suppressHydrationWarning className="bg-[#fce7f0] text-[#4a2835] antialiased selection:bg-[#f472b6] selection:text-white">
        {children}
      </body>
    </html>
  );
}
