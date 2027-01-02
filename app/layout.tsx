import type { Metadata } from 'next';
import { siteMetadata } from '../src/site-metadata';
import { withBasePath } from '../src/site-path';
import StyledComponentsRegistry from './StyledComponentsRegistry';
import { GlobalStyles } from '../src/styles/global';

export const metadata: Metadata = {
  ...siteMetadata,
  manifest: withBasePath('/manifest.webmanifest'),
  icons: {
    icon: { url: withBasePath('/brand/signal.svg'), type: 'image/svg+xml', sizes: 'any' },
    apple: withBasePath('/brand/morning-180.png'),
  },
};

export default function RootLayout({children}: React.PropsWithChildren) {
 return <html lang="ko"><body><StyledComponentsRegistry><GlobalStyles />{children}</StyledComponentsRegistry></body></html>;
}
