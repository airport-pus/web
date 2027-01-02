export default function ServiceOverview() {
  return (
    <section id="overview" className="service-overview" lang="ko" aria-labelledby="overview-title">
      <h2 id="overview-title" className="section-title">
        산들과 함께하는 여행
      </h2>
      <p className="overview-description">공항 상황을 미리 확인하고, 친구와 여행 일정을 나눠 보세요.</p>
      <div className="service-grid">
        <article className="service-assistant">
          <h3>나만의 공항 비서</h3>
          <p>채팅으로 일정을 등록하고 원하는 시간에 알림을 받아요.</p>
        </article>
        <article className="service-airport">
          <h3>공항 정보</h3>
          <p>운항 정보와 보안검색 대기 시간, 주차장 빈자리를 확인해요.</p>
        </article>
        <article className="service-trip">
          <h3>나의 여행</h3>
          <p>친구와 일정을 공유하고 비행&nbsp;경로를 영상으로 다시 봐요.</p>
        </article>
      </div>
    </section>
  );
}
