import Link from 'next/link';
import { withBasePath } from '../src/site-path';
import './site-footer.css';

export default function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <img className="brand-icon" src={withBasePath('/brand/morning-180.png')} alt="" width="28" height="28" />
          <img src={withBasePath('/brand/wordmark.svg')} width="79" height="28" alt="Sandeul" />
        </div>
        <nav aria-label="약관 및 정책">
          <Link href="/privacy"><strong>개인정보 처리방침</strong></Link>
          <Link href="/terms">서비스 이용약관</Link>
        </nav>
        <small>© 2026 Sandeul. All rights reserved.</small>
      </div>
    </footer>
  );
}
