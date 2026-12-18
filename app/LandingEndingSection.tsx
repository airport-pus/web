import { LandingEnding } from '../src/styles/landing-ending';
import { storeLinks } from '../src/store-links';

export default function LandingEndingSection({ children }: React.PropsWithChildren) {
  return (
    <LandingEnding id="download-section">
      <section aria-labelledby="closing-title" className="closing-panel">
        <h2 id="closing-title">공항 가기 전,<br />산들을 열어보세요.</h2>
        <details className="store-picker">
          <summary>
            앱 다운로드
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12l-5-5m5 5 5-5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
          </summary>
          <div className="store-options">
            {([['ios', 'App Store'], ['android', 'Google Play']] as const).map(([key, name]) =>
              storeLinks[key] ? (
                <a key={key} href={storeLinks[key]} target="_blank" rel="noopener noreferrer">{name}</a>
              ) : (
                <button key={key} type="button" className="app-download" aria-label={name + ' 다운로드 안내'}>{name}</button>
              )
            )}
          </div>
        </details>
      </section>
      {children}
    </LandingEnding>
  );
}
