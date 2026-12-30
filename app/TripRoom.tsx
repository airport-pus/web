'use client';

import { useEffect, useRef, useState } from 'react';
import { calendarFile, planMessage, visitTime, type Visit } from '../src/trip-plan';

const key = 'sandeul.trip.v1';

// Keep saved trips accessible from the privacy page without adding a landing section.
export default function SavedTripRoom() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(window.location.hash === '#plan');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    if (active) document.getElementById('plan')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  return active ? <div id="plan"><TripRoom /></div> : null;
}

function TripRoom() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [draft, setDraft] = useState('');
  const [reply, setReply] = useState('');
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState(true);

  useEffect(() => {
    try {
      const saved: Visit[] = JSON.parse(localStorage.getItem(key) || '[]');
      setVisits(saved.filter(v => typeof v.place === 'string' && Number.isFinite(v.at)));
    } catch { setStored(false); }
    setReady(true);
  }, []);

  function save(next: Visit[]) {
    setVisits(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setStored(true); }
    catch { setStored(false); }
  }

  function send() {
    if (!draft.trim()) return;
    const result = planMessage(draft, visits);
    if (typeof result === 'string') { setReply(result); return; }
    const { place, at, minutes } = result;
    const { day, clock } = visitTime(at - (minutes || 0)*60000);
    save([...visits.filter(v => v.at !== at || v.place !== place), result]);
    setReply(minutes ? `${day} ${clock}에 울리도록 설정했어요. 캘린더에 추가해 주세요.`
      : `${day} ${clock} · ${place} 일정을 담았어요.`);
    setDraft('');
  }

  const sorted = [...visits].sort((a,b)=>a.at-b.at);
  const members = Array.from(new Set(visits.map(v=>v.companion).filter(Boolean)));
  return (
    <>
      <button className="open-room" type="button" onClick={()=>dialog.current?.showModal()}>내 여행방 열기 ↗</button>
      <dialog className="planner" ref={dialog} aria-label="내 여행방">
        <div className="planner-title">
          <strong>내 여행방</strong>
          <span>{members.map(name=>'@'+name).join(' ')}</span>
          <button type="button" aria-label="여행방 닫기" onClick={()=>dialog.current?.close()}>×</button>
        </div>
        {sorted.length > 0 && (
          <ol>
            {sorted.map(({at,place,minutes}, i) => {
              const {day,clock} = visitTime(at);
              const visit = sorted[i];
              return <li key={at+place}>
                <span>{!i || day !== visitTime(sorted[i-1].at).day ? day : ''}</span>
                <time dateTime={new Date(at).toISOString()}>{clock}</time>
                <strong>{place}{minutes && <small>{minutes}분 전 알림</small>}</strong>
                <button type="button" aria-label={place+' 일정 삭제'} onClick={()=>{
                  save(visits.filter(v=>v !== visit)); setReply(place+' 일정을 지웠어요.');
                }}>×</button>
              </li>;
            })}
          </ol>
        )}
        <div className="planner-reply" role="status">
          {reply || (visits.length ? '장소와 몇 분 전에 알릴지 알려 주세요.' : '언제, 어디로 갈까요?')}
        </div>
        <form onSubmit={e=>{ e.preventDefault(); send(); }}>
          <input aria-label="여행방 채팅" maxLength={130} value={draft} onChange={e=>setDraft(e.target.value)}
            placeholder={visits.length ? '다음 일정이나 알림을 적어 주세요' : '날짜, 시간, 장소를 한 문장으로'} />
          <button aria-label="보내기" disabled={!ready || !draft.trim()} type="submit">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7"/></svg>
          </button>
        </form>
        <div className="planner-tools">
          <small>{stored ? '이 브라우저에만 저장돼요. @이름은 동행 표시용이에요.' : '저장 공간이 없어 이번 화면에서만 볼 수 있어요.'}</small>
          {visits.length>0 && <a download="산들-여행일정.ics" href={'data:text/calendar;charset=utf-8,'+encodeURIComponent(calendarFile(sorted))}>캘린더에 추가 ↗</a>}
        </div>
      </dialog>
    </>
  );
}
