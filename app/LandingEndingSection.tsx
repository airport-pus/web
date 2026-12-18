import { LandingEnding } from '../src/styles/landing-ending';
import { withBasePath } from '../src/site-path';
import { storeLinks } from '../src/store-links';
import NightSky from './NightSky';

const stores = [
  {
    key: 'ios',
    name: 'App Store',
    icon: <svg width="21" height="24" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" /></svg>,
  },
  {
    key: 'android',
    name: 'Google Play',
    icon: <svg width="21" height="23" viewBox="0 0 512 512" aria-hidden="true"><path fill="#00a0ff" d="M47 24C39 30 34 40 34 54v404c0 14 5 24 13 30l233-232z" /><path fill="#00d95f" d="M387 192 77 26C65 19 55 19 47 24l233 232z" /><path fill="#ffbc00" d="M460 234l-73-42-62 64 62 64 73-42c24-13 24-31 0-44z" /><path fill="#ff3a44" d="M387 320 280 256 47 488c8 5 18 5 30-2z" /></svg>,
  },
] as const;

export default function LandingEndingSection({ children }: React.PropsWithChildren) {
  return (
    <LandingEnding id="download-section">
      <NightSky />
      <section aria-labelledby="closing-title" className="closing-panel">
        <img className="app-icon" src={withBasePath('/brand/app-icon.svg')} width="88" height="88" alt="" />
        <h2 id="closing-title">공항 가기 전,<br />산들을 열어보세요</h2>
        <div className="stores">
          {stores.map(({ key, name, icon }) => {
            const href = storeLinks[key];
            return href ? (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer">{icon}{name}</a>
            ) : (
              <button key={key} type="button" className="app-download" aria-label={`${name} 다운로드 안내`}>{icon}{name}</button>
            );
          })}
        </div>
        {!storeLinks.ios && !storeLinks.android && <p>곧 출시해요. 조금만 기다려주세요.</p>}
      </section>
      {children}
    </LandingEnding>
  );
}
