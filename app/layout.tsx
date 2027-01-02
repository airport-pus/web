import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { siteMetadata } from '../src/site-metadata';
import { withBasePath } from '../src/site-path';
import './globals.css';

const Pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-pretendard',
});

export const metadata: Metadata = {
  ...siteMetadata,
  manifest: withBasePath('/manifest.webmanifest'),
  icons: {
    icon: { url: withBasePath('/brand/signal.svg'), type: 'image/svg+xml', sizes: 'any' },
    apple: withBasePath('/brand/morning-180.png'),
  },
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="ko" className={Pretendard.variable}>
      <body>{children}</body>
    </html>
  );
}
