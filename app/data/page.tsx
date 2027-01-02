import Link from 'next/link';
import styles from './page.module.css';

export const metadata = { title: '데이터 안내 · Sandeul' };

export default function DataPage() {
  return (
    <main className={styles.page}>
      <Link href="/">← 산들 홈</Link>
      <section id="data-info" className={styles.sources}>
        <h2>데이터 안내</h2>
        <p>한국공항공사와 인천국제공항공사가 공개한 운항정보를 바탕으로 필요한 정보를 전달해요.</p>
        <div className={styles.links}>
          <a href="https://www.data.go.kr/data/15160195/openapi.do" target="_blank" rel="noopener noreferrer">
            한국공항공사 ↗
          </a>
          <a href="https://www.data.go.kr/data/15140153/openapi.do" target="_blank" rel="noopener noreferrer">
            인천국제공항공사 ↗
          </a>
        </div>
        <small>
          제공 항목과 갱신 시점은 공항·출처별로 달라요. 탑승 전에는 항공사·공항 안내도 함께 확인해 주세요.
        </small>
      </section>
    </main>
  );
}
