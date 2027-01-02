import Link from 'next/link';
import { withBasePath } from '../src/site-path';

// Keep fragment navigation and Back together in the browser history.
const privacyCards = [
  {
    title: '이메일 문의',
    description: '여권 번호나 예약 번호는 이메일에 적지 마세요.',
    image: 'messages',
    href: withBasePath('/privacy#contact'),
  },
  {
    title: '저장한 일정',
    description: '일정은 처음 저장한 브라우저에만 남아 있어요.',
    image: 'bag',
    href: withBasePath('/privacy#delete'),
  },
  {
    title: '캘린더 일정',
    description: '캘린더로 옮긴 일정은 해당 앱에서 삭제해 주세요.',
    image: 'calendar',
    href: withBasePath('/privacy#calendar'),
  },
];

const updateDate = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const updates = [
  {
    date: '2026-12-30',
    title: '출발 알림 미리 보기',
    body: (
      <>
        <a href="#features">휴대폰 화면</a>의 화살표를 누르면 도쿄행 비행기 출발 한 시간 전 알림을 미리 볼 수
        있어요.
      </>
    ),
  },
  {
    date: '2026-12-29',
    title: '여행 일정을 캘린더에 저장하기',
    body: (
      <>
        이전에 내려받은 일정 파일(.ics)은 캘린더 앱에서 열어 볼 수 있어요.{' '}
        <a href={withBasePath('/privacy#calendar')} hrefLang="ko">
          내보낸 일정 관리하기
        </a>
      </>
    ),
  },
  {
    date: '2026-12-28',
    title: '새로워진 산들 첫 화면',
    body: (
      <>
        <a href="#top">첫 화면</a>에서 파란 목베개를 베고 쉬는 산들을 만나 보세요.
      </>
    ),
  },
].sort((a, b) => b.date.localeCompare(a.date));

function DisclosureIcon() {
  return (
    <svg
      className="disclosure-icon"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 10h14" />
      <path d="M10 3v14" />
    </svg>
  );
}

export default function SiteInfo() {
  return (
    <>
      <section id="privacy" lang="ko" className="privacy-section" aria-labelledby="privacy-title">
        <div className="info-layout">
          <h2 className="section-title" id="privacy-title">
            개인정보 보호
          </h2>
          <p className="overview-description">여행 정보의 저장 위치와 삭제 방법을 확인하세요.</p>
          <div className="privacy-actions">
            <Link href="/privacy" hrefLang="ko">
              개인정보 처리방침
            </Link>
            <Link href="/terms" hrefLang="ko">
              이용약관
            </Link>
            <a href="#updates">업데이트</a>
          </div>
          <div className="privacy-cards">
            {privacyCards.map(({ title, description, image, href }) => (
              <a key={image} href={href} hrefLang="ko">
                <img
                  src={withBasePath(`/assets/privacy/${image}.webp`)}
                  alt=""
                  width="512"
                  height="512"
                  loading="lazy"
                />
                <div>
                  <h3>
                    {title}
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 16 16 4M5 4h11v11"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </h3>
                  <p>{description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="updates" className="updates" lang="ko" aria-labelledby="updates-title">
        <h2 className="section-title" id="updates-title">
          산들 업데이트 내역
        </h2>
        {updates.map(({ date, title, body }, index) => (
          <details key={date + title} name="sandeul-updates" open={index === 0}>
            <summary>
              <span>{title}</span>
              <time dateTime={date}>{updateDate.format(new Date(date))}</time>
              <DisclosureIcon />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </section>
    </>
  );
}
