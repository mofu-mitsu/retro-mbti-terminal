import type {Metadata, Viewport} from 'next';

// スマホのダブルタップ拡大を固定（誤操作防止）
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};
import Script from 'next/script';
import './globals.css';

// もふみつ工房共通のGA4測定ID（工房サイト・他の診断ツールと同一プロパティ）
const GA_MEASUREMENT_ID = 'G-GNTX973GET';

export const metadata: Metadata = {
  verification: { google: 'b7ayC_ApkqZfpMCdnvnmZPQtpDMW8FATSpv0q1T2uV4' },
  metadataBase: new URL('https://retro-mbti-terminal.vercel.app'),
  alternates: { canonical: 'https://retro-mbti-terminal.vercel.app/' },
  title: 'レトロMBTIターミナル',
  description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
  openGraph: {
    title: 'レトロMBTIターミナル',
    description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
    type: 'website',
    images: [{ url: '/ogp.jpg', width: 1206, height: 631, alt: 'レトロMBTIターミナル' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'レトロMBTIターミナル',
    description: '8つの心理機能（主機能・補助の欠損痛・第三・劣勢・盲点）とジャンパー構造、AI機械学習類似度を多角的に解析するレトロピンク認知診断機。',
    images: ['/ogp.jpg'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ja">
      <body suppressHydrationWarning className="bg-[#fce7f0] text-[#4a2835] antialiased selection:bg-[#f472b6] selection:text-white">
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
