import Link from 'next/link';
import { withBasePath } from '../src/site-path';
import './site-footer.css';

export default function SiteFooter({ landing = false }: { landing?: boolean }) {
  const copyright = <small>© 2027 Sandeul. All rights reserved.</small>;
  const policies = (
    <nav lang="ko" aria-label="약관 및 정책">
      <Link href="/privacy" hrefLang="ko">
        개인정보 처리방침
      </Link>
      <Link href="/terms" hrefLang="ko">
        서비스 이용약관
      </Link>
    </nav>
  );
  return (
    <footer id="footer" lang="en" className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <img src={withBasePath('/brand/wordmark.svg')} width="198" height="29" alt="Sandeul" />
        </div>
        {landing ? (
          <address className="footer-contact">
            <span>Contact</span>
            <a href="mailto:contact@sandeul.app">contact@sandeul.app</a>
            <span>GitHub</span>
            <a href="https://github.com/Sandeul-Team" target="_blank" rel="noopener noreferrer">
              Sandeul Team
            </a>
          </address>
        ) : (
          <>
            {policies}
            {copyright}
          </>
        )}
      </div>
      {landing && (
        <div className="footer-signature">
          <div
            className="ending-wordmark"
            role="img"
            aria-label="I Know Your ETA"
            style={{ maskImage: `url(${withBasePath('/assets/closing/i-know-your-eta.svg')})` }}
          />
          <div className="footer-legal">
            {copyright}
            {policies}
          </div>
        </div>
      )}
    </footer>
  );
}
