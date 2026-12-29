export type Visit = { place: string; at: number; minutes?: number; companion?: string };

export function visitTime(at: number) {
  const d = new Date(at);
  return {
    day: `${d.getMonth()+1}월 ${d.getDate()}일`,
    clock: [d.getHours(), d.getMinutes()].map(v=>String(v).padStart(2,'0')).join(':'),
  };
}

// Parse the time separately from a follow-up like "함덕 가기 10분 전에 알려줘".
export function planMessage(input: string, visits: Visit[], now = new Date()): Visit | string {
  const companion = input.match(/@([가-힣a-zA-Z0-9_]+)/)?.[1]?.replace(/(이랑|랑|하고|와|과)$/, '');
  const text = input.replace(/@[가-힣a-zA-Z0-9_]+/g, '').trim();
  const alarm = text.match(/(\d+)\s*(분|시간)\s*전/);
  if (alarm) {
    const query = text.split(alarm[0])[0].replace(/\s*(가기|일정|알림|출발|도착)?\s*$/, '').trim();
    const found = query ? visits.filter(item => item.place.includes(query)) : visits.slice(-1);
    if (found.length !== 1) return '알림을 받을 장소 이름을 일정표와 똑같이 적어 주세요.';
    const minutes = Number(alarm[1]) * (alarm[2] === '시간' ? 60 : 1);
    if (minutes < 1 || minutes > 1440) return '알림은 1분 전부터 24시간 전까지 정할 수 있어요.';
    if (found[0].at - minutes * 60000 <= now.getTime()) return '이미 지난 알림 시간이에요.';
    return {...found[0], minutes};
  }
  const when = text.match(/(오전|오후|아침|저녁|밤|새벽|낮)?\s*(\d{1,2})\s*(?:시(?:\s*(\d{1,2})분|\s*(반))?|:(\d{2}))(?:에는|엔|에|쯤)?/);
  if (!when) return '몇 시에 어디로 갈지 함께 적어 주세요.';
  let hour = Number(when[2]);
  const minute = Number(when[3] || (when[4] ? 30 : when[5]) || 0);
  if (hour > 23 || minute > 59 || (when[1] && (hour < 1 || hour > 12))) return '시간을 다시 확인해 주세요.';
  if (when[1]) hour = hour % 12 + (/오후|저녁|밤|낮/.test(when[1]) ? 12 : 0);
  const date = text.match(/오늘|내일|모레|다음\s*날|(?:(\d{4})년\s*)?(?:(\d{1,2})월\s*)?(\d{1,2})일(?:에는|엔|에)?/);
  const last = visits.at(-1);
  const at = new Date(last?.at ?? now);
  if (date?.[3]) {
    const year = Number(date[1] || (date[2] ? now : at).getFullYear());
    const month = date[2] ? Number(date[2])-1 : at.getMonth();
    const day = Number(date[3]);
    at.setFullYear(year,month,day);
    if (at.getMonth() !== month || at.getDate() !== day) return '달력에 있는 날짜로 다시 적어 주세요.';
    if (!date[1] && at.toDateString() !== now.toDateString() && at < now) {
      if (date[2]) at.setFullYear(year+1);
      else at.setMonth(month+1);
      if (at.getDate() !== day) return '여행할 월과 일을 함께 적어 주세요.';
    }
  } else if (date) {
    if (/다음/.test(date[0])) at.setDate(at.getDate()+1);
    else {
      at.setTime(now.getTime());
      at.setDate(at.getDate() + ['오늘','내일','모레'].indexOf(date[0]));
    }
  }
  at.setHours(hour,minute,0,0);
  const place = text.replace(when[0], ' ').replace(date?.[0] ?? '', ' ')
    .replace(/[.,!?~]/g, '').replace(/\s+/g,' ').trim()
    .replace(/\s*(?:가자|갈래|갈 거야|갈거야|가고 싶어|어때|방문|만나|가요|갈게|일정 추가해줘)$/, '')
    .replace(/(?:에서|으로|에)$/, '').trim();
  if (!place || place.length > 40) return '장소 이름을 짧게 적어 주세요.';
  if (visits.some(v=>v.at === at.getTime() && v.place === place)) return '이미 일정표에 있는 장소와 시간이에요.';
  return { place, at: at.getTime(), companion };
}

export function calendarFile(visits: Visit[]) {
  const utc = (time:number) => new Date(time).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z');
  const escape = (s:string) => s.replace(/[\\,;]/g, '\\$&').replace(/[\r\n]/g,' ');
  const events = visits.flatMap(({at, place, minutes, companion}, index) => [
    'BEGIN:VEVENT', 'UID:'+at+'-'+index+'@sandeul.app', 'DTSTAMP:'+utc(Date.now()),
    'DTSTART:'+utc(at), 'SUMMARY:'+escape(place + (companion?' · @'+companion:'')), 'LOCATION:'+escape(place),
    ...(minutes ? ['BEGIN:VALARM','TRIGGER:-PT'+minutes+'M','ACTION:DISPLAY','DESCRIPTION:'+escape(place),'END:VALARM'] : []),
    'END:VEVENT',
  ]);
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sandeul//Trip//KO',...events,'END:VCALENDAR',''].join('\r\n');
}
