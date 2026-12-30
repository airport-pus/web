import { withBasePath } from '../src/site-path';

// Static excerpts of one trip, separate from the visitor's saved itinerary.
const jet = 'M12 0Q11.6-1.5 8.5-1.5L3-1.6 -3-10H-5L-2.5-1.6 -8-1 -10.5-4H-12L-11 0 -12 4H-10.5L-8 1 -2.5 1.6 -5 10H-3L3 1.6 8.5 1.5Q11.6 1.5 12 0Z';

function Request({ text, width }: { text: string; width: number }) {
  return (
    <g transform={`translate(${272 - width} 45)`}>
      <rect width={width} height="41" rx="20.5" fill="#e0efff" />
      <text x={width / 2} y="25.5" textAnchor="middle" fill="#1758ad" fontWeight="570">{text}</text>
    </g>
  );
}

export function AirportInfo() {
  return (
    <>
      <Request text="지금 김해공항 국제선 어때?" width={187} />
      <g transform="translate(27 98)">
        <rect className="surface" width="246" height="56" rx="16" />
        <circle cx="30" cy="28" r="16" fill="#e6f2ff" />
        <path d="M30 18l8 3v6c0 5-3 8-8 11-5-3-8-6-8-11v-6Z" fill="#4093fe" />
        <path d="m26.5 27.5 2.4 2.4 4.9-5" stroke="white" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="56" y="33">보안검색 대기</text>
        <text className="value" x="228" y="34" textAnchor="end">약 12분</text>
      </g>
      <g transform="translate(27 162)">
        <rect className="surface" width="246" height="56" rx="16" />
        <circle cx="30" cy="28" r="16" fill="#d6f8f2" />
        <rect x="21" y="19" width="18" height="18" rx="5" fill="#11b5a4" />
        <text x="30" y="33" fill="white" fontWeight="780" textAnchor="middle">P</text>
        <text x="56" y="33">P2 주차장</text>
        <text className="value" x="228" y="34" textAnchor="end">48자리</text>
      </g>
    </>
  );
}

export function BoardingPass() {
  return (
    <>
      <rect className="surface" x="50" y="35" width="226" height="158" rx="17" />
      <rect className="surface" x="38" y="47" width="226" height="158" rx="17" />
      <g transform="translate(25 59)">
        <rect className="surface" width="226" height="167" rx="17" />
        <text x="17" y="28" fontSize="12.5">6월 14일 · 국제선</text>
        <circle cx="174" cy="23.5" r="3.5" fill="#18bb95" />
        <text x="208" y="28" fontSize="12" fill="#099576" textAnchor="end">정시</text>
        <g fontSize="25" fontWeight="760">
          <text x="17" y="70">PUS</text>
          <text x="208" y="70" textAnchor="end">NRT</text>
        </g>
        <g className="detail">
          <text x="17" y="88">부산 김해</text>
          <text x="208" y="88" textAnchor="end">도쿄 나리타</text>
        </g>
        <path d="M77 64h72" stroke="#a8caff" strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 5" />
        <path d={jet} transform="translate(113 64)" fill="#237cf6" stroke="white" strokeWidth="5" paintOrder="stroke" />
        <path d="M0 106h226" stroke="#d8dee7" strokeDasharray="4 4" />
        {['출발', '탑승구', '도착'].map((item, i) => (
          <g key={item} transform={`translate(${[18, 113, 208][i]} 127)`} textAnchor={(['start','middle','end'] as const)[i]}>
            <text className="detail">{item}</text>
            <text y="20" fontSize="16" fontWeight="700">{['15:10', '7', '17:30'][i]}</text>
          </g>
        ))}
      </g>
    </>
  );
}

export function DepartureAlert() {
  return (
    <>
      <Request text="출발 30분 전에 알려줘" width={158} />
      <g transform="translate(25 103)">
        <rect className="surface" x="14" y="25" width="222" height="89" rx="22" />
        <rect className="surface" x="7" y="13" width="236" height="89" rx="22" />
        <rect className="surface" width="250" height="89" rx="22" />
        <clipPath id="alert-icon"><rect x="14" y="25" width="39" height="39" rx="10" /></clipPath>
        <image href={withBasePath('/brand/morning-180.png')} x="14" y="25" width="39" height="39" clipPath="url(#alert-icon)" />
        <text x="64" y="28" fontWeight="740">산들</text>
        <text className="detail" x="234" y="27" textAnchor="end">오후 2:40</text>
        <text x="64" y="49" fontWeight="535" fontSize="13.2">도쿄행 비행기 출발까지</text>
        <text x="64" y="67" fontWeight="535" fontSize="13.2">30분 남았어요.</text>
      </g>
    </>
  );
}

export function Schedule() {
  return (
    <>
      <Request text="내일 저녁 6시 도쿄 타워 일정 넣어줘" width={232} />
      <g transform="translate(28 100)">
        <rect className="surface" width="223" height="117" rx="17" />
        <circle cx="23" cy="24" r="8" fill="#2d88fc" />
        <path d="m19.5 24 2.3 2.3 4.6-4.8" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="38" y="29" fontSize="13">일정표에 추가했어요.</text>
        <path d="M15 44H208" stroke="#eef0f4" />
        <rect x="15" y="57" width="41" height="44" rx="9" fill="#fff" stroke="#ebedf3" />
        <path d="M15 66q0-9 9-9h23q9 0 9 9v5H15Z" fill="#ff7777" />
        <text x="35" y="68" textAnchor="middle" fill="white" fontSize="10">6월</text>
        <text x="35" y="92" textAnchor="middle" fontWeight="750" fontSize="19">15</text>
        <text x="69" y="75" className="value">도쿄 타워</text>
        <text x="69" y="94" className="detail">오후 6:00</text>
      </g>
    </>
  );
}

export function TravelRoom() {
  return (
    <g transform="translate(34 39)">
      <rect className="surface" width="232" height="205" rx="18" />
      <text className="value" x="18" y="32">도쿄 여행</text>
      {['#64a4fa', '#f5a477'].map((color, i) => (
        <g key={color} transform={`translate(${187+i*17} 26)`}>
          <circle r="13.5" fill={i ? '#fff0dc' : '#e3efff'} stroke="white" strokeWidth="2" />
          <circle cy="-3" r="4.3" fill={color} />
          <path d="M-8 8a8 6.8 0 0 1 16 0Q0 15-8 8Z" fill={color} />
        </g>
      ))}
      <text x="18" y="55" className="detail">6월 15일 · 여행 둘째 날</text>
      <path d="M74 84v80" stroke="#dfe9ff" strokeWidth="2" />
      {['메이지 신궁', '시부야 스카이', '도쿄 타워'].map((place, i) => (
        <g key={place} transform={`translate(0 ${89+i*38})`}>
          <text x="18" fontSize="13" fill="#58677e">{['10:00', '14:30', '18:00'][i]}</text>
          <circle cx="74" cy="-5" r="5" fill="#4b93ff" stroke="white" strokeWidth="2" />
          <text x="90">{place}</text>
        </g>
      ))}
    </g>
  );
}

export function TravelLog() {
  return (
    <g transform="translate(27 47)">
      <rect className="surface" width="246" height="182" rx="17" />
      <text x="15" y="27">부산에서 도쿄까지</text>
      <text className="detail" x="231" y="27" textAnchor="end">6월 14일</text>
      <svg x="12" y="41" width="222" height="110" viewBox="0 47 400 198">
        <clipPath id="log-map"><rect y="47" width="400" height="198" rx="17" /></clipPath>
        <g clipPath="url(#log-map)">
          <rect y="47" width="400" height="198" fill="#c4ddff" />
          <image href={withBasePath('/assets/korea-japan.svg')} x="-30" y="-60" width="460" height="500" />
          <path d="M58 177Q186 29 342 159" fill="none" stroke="#8da9dd" strokeWidth="4" strokeDasharray="3 8" />
          <path d="M58 177Q131 92 214 107" fill="none" stroke="#237cf6" strokeWidth="4" />
          <path d={jet} transform="translate(214 107) rotate(5) scale(1.6)" fill="#237cf6" stroke="white" strokeWidth="2" paintOrder="stroke" />
          <g fill="#297deb" stroke="white" strokeWidth="4">
            <circle cx="58" cy="177" r="8" />
            <circle cx="342" cy="159" r="8" />
          </g>
        </g>
      </svg>
      <path d="M17 160v10m5-10v10" stroke="#292e42" strokeWidth="3" />
      <path d="M37 165H230" stroke="#d8dde4" strokeWidth="4" strokeLinecap="round" />
      <path d="M37 165H144" stroke="#408afa" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}
