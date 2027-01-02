export const metadata = {
  title: '개인정보 처리방침 · 산들',
  description: '산들 웹사이트의 정보 처리 범위와 이전에 저장한 일정의 삭제 방법을 안내합니다.',
};

export default function PrivacyPage() {
  return (
    <>
      <h1>개인정보 처리방침</h1>
      <p>산들 웹사이트는 회원가입 없이 이용할 수 있습니다.</p>

      <h2 id="delete">이전에 저장한 일정 삭제</h2>
      <p>
        이 사이트에서 이전에 등록한 일정은 당시 사용한 브라우저에만 저장됐습니다. 날짜, 시간, 장소, 동행
        표시명과 알림 시간은 사이트 데이터를 지울 때까지 남아 있을 수 있습니다.
      </p>
      <p>
        저장한 일정을 모두 삭제하려면 당시 사용한 기기의 브라우저 설정에서 산들 사이트 데이터를 삭제해 주세요.
        이 작업은 같은 사이트에 저장된 다른 데이터도 함께 삭제합니다.
      </p>

      <h2 id="calendar">캘린더로 내보낸 일정</h2>
      <p>
        사이트 데이터를 지워도 이미 내려받은 일정 파일과 캘린더에 추가한 일정은 남아 있습니다. 삭제하려면
        기기에서 파일을 지우고 캘린더 앱에서도 해당 일정을 삭제해 주세요.
      </p>

      <h2>웹사이트 접속 기록</h2>
      <p>
        {
          '산들 웹사이트에는 광고용 추적 도구가 없습니다. 배포 사이트의 호스팅 서비스인 GitHub Pages는 보안 목적으로 방문자의 IP 주소를 기록하고 보관합니다. 자세한 내용은 '
        }
        <a href="https://docs.github.com/ko/pages/getting-started-with-github-pages/what-is-github-pages">
          GitHub Pages 안내
        </a>
        에서 확인할 수 있습니다.
      </p>

      <h2 id="contact">개인정보 관련 문의</h2>
      <p>
        {'이용자와 법정대리인은 개인정보 처리나 일정 삭제 방법에 관해 '}
        <a href="mailto:contact@sandeul.app">contact@sandeul.app</a>으로 문의할 수 있습니다. 문의할 때 여권
        번호나 예약 번호는 보내지 마세요.
      </p>
    </>
  );
}
