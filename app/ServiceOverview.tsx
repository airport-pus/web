import { Mascot } from './AirportScene';
import FeatureRail from './FeatureRail';
import { AirportInfo, BoardingPass, DepartureAlert, Schedule, TravelRoom, TravelLog } from './FeaturePreviews';

const features = [
  {
    title: '출발 전, 실시간 공항 정보',
    copy: <>보안검색 대기 시간부터 주차장 빈자리까지<br />집을 나서기 전에 산들에 물어보세요.</>,
    Preview: AirportInfo,
  },
  {
    title: '한눈에 보는 내 항공편',
    copy: <>목록에서 탈 비행기를 선택해 두면<br />탑승구와 지연 여부를 바로 볼 수 있어요.</>,
    Preview: BoardingPass,
  },
  {
    title: '원하는 시간에 출발 알림',
    copy: <>출발 한 시간 전에도, 30분 전에도<br />부탁한 시간에 맞춰 산들이 알려드려요.</>,
    Preview: DepartureAlert,
  },
  {
    title: '채팅 한 줄로 일정 등록',
    copy: <>갈 곳과 시간을 말하면 일정표에 담아드려요.<br />일정마다 알림도 따로 정할 수 있어요.</>,
    Preview: Schedule,
  },
  {
    title: '친구와 함께 쓰는 여행방',
    copy: <>여행방에 친구를 초대해 보세요.<br />일정이 바뀌어도 다 같이 볼 수 있어요.</>,
    Preview: TravelRoom,
  },
  {
    title: '영상으로 남기는 비행 기록',
    copy: <>내가 탄 비행기가 지나온 길을<br />영상으로 저장하고 언제든 다시 꺼내 봐요.</>,
    Preview: TravelLog,
  },
];

export default function ServiceOverview() {
  return (
    <section id="overview" className="trip-intro" aria-labelledby="trip-intro-title">
      <h2 id="trip-intro-title">
        출발 준비부터 여행 기록까지,<br /> 산들<span className="trip-guide"><Mascot face="luggage" /></span> 하나로
      </h2>
      <p className="trip-summary">
        공항 상황은 채팅으로 물어보고,<br /> 출발 알림과 여행 일정은 산들에 맡겨 보세요.
      </p>
      <FeatureRail>
        {features.map(({ title, copy, Preview }) => (
          <li key={title}>
            <svg className="feature-preview" viewBox="0 0 300 270" aria-hidden="true">
              <Preview />
            </svg>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </FeatureRail>
    </section>
  );
}
