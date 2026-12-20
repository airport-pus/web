import { withBasePath } from '../src/site-path';
import StyledComponentsRegistry from './StyledComponentsRegistry';
import { GlobalStyles } from '../src/styles/global';

export const metadata = {
 title: '산들 · 나만의 공항 비서',
 description: '산들은 국내 공항의 운항, 혼잡도, 주차 정보를 한곳에서 확인하는 앱입니다.',
 openGraph: {title:'산들 · 나만의 공항 비서',description:'국내 공항의 운항, 혼잡도와 주차 정보를 한곳에서 확인하세요.',type:'website'},
 twitter: {card:'summary_large_image'},
 manifest: withBasePath('/manifest.webmanifest'),
 icons: {icon: {url:withBasePath('/brand/sandeul-wink.png'),type:'image/png',sizes:'64x64'},apple:withBasePath('/brand/morning-180.png')},
};

export default function RootLayout({children}: React.PropsWithChildren) {
 return <html lang="ko"><head><link rel="preload" href={withBasePath('/fonts/outfit-500.ttf')} as="font" type="font/ttf" crossOrigin="anonymous" /></head><body><StyledComponentsRegistry><GlobalStyles />{children}</StyledComponentsRegistry></body></html>;
}
