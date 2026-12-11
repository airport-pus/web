'use client';

import styled from 'styled-components';
import PhoneStory from './PhoneStory';

const Questions = styled.section`
  width: min(1040px, calc(100% - 40px));
  margin: clamp(76px, 10vw, 144px) auto 0;
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  align-items: start;
  gap: 32px;

  h2 { font-size: clamp(30px, 3.6vw, 48px); line-height: 1.24; letter-spacing: -.045em; }
  details { border-bottom: 1px solid #dce1e6; }
  details:first-child { border-top: 1px solid #dce1e6; }
  summary { display: flex; align-items: center; justify-content: space-between; gap: 18px; padding: 22px 0; cursor: pointer; list-style: none; font-weight: 600; color: var(--ink); }
  summary::-webkit-details-marker { display: none; }
  summary span { font-size: 21px; line-height: 1; font-weight: 400; }
  details[open] summary span { transform: rotate(45deg); }
  p { margin: -4px 28px 22px 0; font-size: 16px; line-height: 1.7; }
  @media (max-width: 700px) { grid-template-columns: 1fr; gap: 24px; }
`;

const questions = [
  ['어떤 공항을 준비하고 있나요?', '김해·인천·김포·제주국제공항부터 준비하고 있어요. 혼잡도와 주차 정보 등 확인할 수 있는 항목은 공항마다 달라요.'],
  ['내 항공편의 출발 알림은 어떻게 받나요?', '내 항공권에 항공편을 담고, 출발 얼마 전에 알림을 받을지 고르는 기능을 준비하고 있어요.'],
  ['친구와 여행 기록도 남길 수 있나요?', '함께 여행을 기록하고, 친구가 어느 나라를 지나고 있는지 지구본에서 보는 기능을 준비하고 있어요. 다녀온 비행 경로도 모아볼 수 있도록 만들고 있어요.'],
];

export default function ProductStorySection() {
  return (
    <div id="product-story">
      <PhoneStory />
      <Questions aria-labelledby="faq-title">
        <h2 id="faq-title">자주 묻는 질문</h2>
        <div>{questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}</div>
      </Questions>
    </div>
  );
}
