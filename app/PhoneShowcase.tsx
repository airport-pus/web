'use client';

import { useState } from 'react';
import { withBasePath } from '../src/site-path';
import PhoneMockup from './PhoneMockup';
import './phone-showcase.css';

export default function PhoneShowcase() {
  const [sent, setSent] = useState(false);

  return (
    <div id="features" className="phone-stage" role="group" aria-label="출발 알림 미리 보기">
      <PhoneMockup>
        <span id="phone-alert" role="status" aria-atomic="true">
          {sent && (
            <span className="phone-notification">
              <img src={withBasePath('/brand/morning-180.png')} width="40" height="40" alt="" />
              <span>
                <span className="phone-notification-title">
                  <b>산들</b>
                  <small>지금</small>
                </span>
                도쿄행 비행기 출발까지
                <br />한 시간 남았어요.
              </span>
            </span>
          )}
        </span>
      </PhoneMockup>
      <button
        type="button"
        className="phone-request"
        aria-label={sent ? '요청 문구로 돌아가기' : '알림 요청 미리 보기'}
        aria-describedby="phone-request-text"
        aria-expanded={sent}
        aria-controls="phone-alert"
        onClick={() => setSent((value) => !value)}
      >
        <span id="phone-request-text">{sent ? '출발 알림 설정 완료' : '출발 한 시간 전에 알려줘'}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={sent ? 'm5 12 5 5 9-10' : 'M12 20V4m-7 7 7-7 7 7'} />
        </svg>
      </button>
    </div>
  );
}
