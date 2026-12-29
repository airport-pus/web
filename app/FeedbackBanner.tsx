'use client';

import { useRef, useState } from 'react';
import { Mascot } from './AirportScene';
import './feedback.css';

const inbox = 'contact@sandeul.app';
const ratings = [1, 2, 3, 4, 5];

export default function FeedbackBanner() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const body = [rating ? `산들 서비스 평가 ${rating}/5점` : '', message.trim()].filter(Boolean).join('\r\n\r\n');
  const draft = `mailto:${inbox}?subject=${encodeURIComponent('산들 서비스 의견')}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <button id="feedback" className="feedback-banner" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <span className="feedback-copy">
          <span>산들 서비스 개선 제안</span>
          <strong>불편한 점이나 필요한 기능을 알려주세요</strong>
          <span className="feedback-action">의견 남기기</span>
        </span>
        <Mascot face="music" />
      </button>
      <dialog ref={dialog} className="feedback-dialog" aria-labelledby="feedback-title">
        <button className="feedback-close" type="button" aria-label="닫기" onClick={() => dialog.current?.close()}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <h2 id="feedback-title">산들 팀에 의견 남기기</h2>
        <p>별점과 의견 중 하나만 작성해도 됩니다.</p>
        <div className="feedback-stars" role="group" aria-label="서비스 별점">
          {ratings.map(score => (
            <button type="button" key={score} aria-label={score + '점'} aria-pressed={score === rating}
              className={score <= rating ? 'filled' : undefined}
              onClick={() => setRating(score === rating ? 0 : score)}>
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 15 8.4 22 9.4 17 14.3 18.2 21.3 12 18 5.8 21.3 7 14.3 2 9.4 9 8.4Z"
                  stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              </svg>
            </button>
          ))}
        </div>
        <div className="feedback-message">
          <textarea aria-label="서비스 의견" rows={4} maxLength={500} value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder="불편했던 점이나 필요한 기능을 적어주세요."/>
          <span aria-hidden="true">{message.length} / 500</span>
        </div>
        <a className="feedback-send" aria-disabled={!body} href={body ? draft : undefined}>
          메일 앱에서 의견 보내기
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </dialog>
    </>
  );
}
