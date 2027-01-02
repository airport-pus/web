import type { Metadata } from 'next';

export const homeUrl = 'https://sandeul-team.github.io/web/';

const title = '산들, 나만의 든든한 공항 비서';
const description =
  '보안검색 대기 시간과 주차장 빈자리를 확인하고, 채팅으로 출발 알림과 여행 일정을 챙겨 보세요.';
const image = {
  url: new URL('brand/sandeul-og.png?v=signal', homeUrl).href,
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: '목베개를 한 산들 캐릭터와 별 모양의 SANDEUL 로고, 나만의 든든한 공항 비서',
};

export const siteMetadata = {
  title,
  description,
  openGraph: {
    type: 'website',
    siteName: '산들',
    locale: 'ko_KR',
    title,
    description,
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: image.url, alt: image.alt }],
  },
} satisfies Metadata;
