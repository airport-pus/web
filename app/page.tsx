import { withBasePath } from '../src/site-path';
import { SiteHeader } from '../src/styles/header';
import AppLanding from './AppLanding';
import FooterWordmark from './FooterWordmark';
import LandingEndingSection from './LandingEndingSection';
import { SiteFooter } from '../src/styles/footer';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';

export default function HomePage() {
  return (
    <>
      <SiteHeader className="top on-board">
        <div className="wrap landing-grid">
          <a className="brand" href="#" aria-label="산들 홈">
            <img src={withBasePath('/brand/sandeul.svg')} alt="" width="250" height="64" />
          </a>
          <nav aria-label="주요 메뉴">
            <button type="button" id="mcp-button" className="mcp-connect">
              MCP
            </button>
            <button type="button" className="app-download">
              앱 다운로드
            </button>
          </nav>
        </div>
      </SiteHeader>

      <AppLanding />
      <LandingEndingSection>
        <SiteFooter>
          <div className="section-shell">
            <div className="footer-brand">
              <img src={withBasePath('/brand/sandeul.svg')} width="100" height="26" alt="Sandeul" />
              <span>© 2026 Sandeul. All rights reserved.</span>
            </div>
            <nav aria-label="서비스 정보">
              <a href="mailto:contact@sandeul.app">contact@sandeul.app</a>
              <a href={withBasePath('/data')}>데이터 안내</a>
              <a href="https://github.com/airport-pus/web" target="_blank" rel="noopener noreferrer">
                개발자 GitHub ↗
              </a>
            </nav>
          </div>
          <FooterWordmark />
        </SiteFooter>
      </LandingEndingSection>
      <Toast id="ai-toast" role="status" aria-live="polite"></Toast>
      <LandingRuntime />
    </>
  );
}
