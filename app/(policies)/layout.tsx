import Link from 'next/link';
import SiteFooter from '../SiteFooter';
import { withBasePath } from '../../src/site-path';
import styles from './policy.module.css';

export const metadata = { robots: { index: false } };

export default function PolicyLayout({ children }: React.PropsWithChildren) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" aria-label="산들 홈">
          <img src={withBasePath('/brand/morning-180.png')} width="30" height="30" alt="" />
          <img src={withBasePath('/brand/wordmark.svg')} width="84" height="30" alt="Sandeul" />
        </Link>
        <Link href="/#footer">홈으로</Link>
      </header>
      <main className={styles.content}>
        <span className={styles.status}>산들 웹사이트 · 검토용 초안</span>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
