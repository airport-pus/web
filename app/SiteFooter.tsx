import type { CSSProperties } from 'react';
import Link from 'next/link';
import { withBasePath } from '../src/site-path';
import './site-footer.css';

export default function SiteFooter({ landing = false }: { landing?: boolean }) {
  const copyright = <small lang="en">© 2027 Sandeul. All rights reserved.</small>;
  const policies = (
    <nav aria-label="약관 및 정책">
      <Link href="/privacy">개인정보 처리방침</Link>
      <Link href="/terms">서비스 이용약관</Link>
    </nav>
  );
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <img src={withBasePath('/brand/wordmark.svg')} width="198" height="29" alt="Sandeul" />
        </div>
        {landing ? (
          <address className="footer-contact" lang="en">
            <span>Contact</span>
            <a href="mailto:contact@sandeul.app">contact@sandeul.app</a>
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
            lang="en"
            aria-label="I know your ETA"
            style={{
              '--wide-title': `url(${withBasePath('/assets/closing/i-know-your-eta.svg')})`,
              '--stacked-title': `url(${withBasePath('/assets/closing/i-know-your-eta-stacked.svg')})`,
            } as CSSProperties}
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
