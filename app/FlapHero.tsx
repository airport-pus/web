'use client';

import { useEffect, useRef, useState } from 'react';
import { withBasePath } from '../src/site-path';
import { FlapHeroLayout } from '../src/styles/flap-hero';

// 소개용 예시. 실제 운항·혼잡도·주차 정보가 아니다.
type Entry = [first: string, second: string, third: string, status: string, tone?: 'calm' | 'alert'];
const boards: { title: string; rows: Entry[] }[] = [
  { title: '김포공항 출발편', rows: [['07:35', '제주', '12번', '탑승중', 'calm'], ['07:50', '김해', '7번', '정시'], ['08:05', '여수', '5번', '지연', 'alert'], ['08:20', '제주', '14번', '정시']] },
  { title: '김포공항 보안검색', rows: [['A 구역', '8분', '대기', '여유', 'calm'], ['B 구역', '14분', '대기', '보통'], ['C 구역', '23분', '대기', '혼잡', 'alert'], ['D 구역', '11분', '대기', '보통']] },
  { title: '김포공항 주차장', rows: [['제1주차', '312면', '남음', '여유', 'calm'], ['제2주차', '48면', '남음', '보통'], ['제3주차', '0면', '남음', '만차', 'alert'], ['화물청사', '96면', '남음', '보통']] },
];
const COLUMNS = 20;
const HOLD = 5200;
const MASCOT = '☻';
const pool = [...'가나다라마바사아자차카타파하김포제주여수청주대구광주울산0123456789'];

// 다섯 칸, 네 칸, 세 칸, 세 칸. 좁은 화면에서는 셋째 묶음(10~14번 칸)을 숨긴다.
function lay([first, second, third, status]: Entry) {
  const line = Array<string>(COLUMNS).fill(' ');
  const put = (text: string, at: number) => [...text].forEach((letter, index) => { line[at + index] = letter; });
  put(first, 0);
  put(second, 6);
  put(third, 11);
  put(status, 17);
  return line;
}

function linesOf(index: number) {
  const { title, rows } = boards[index];
  return [
    { letters: [...title.padEnd(COLUMNS)], tone: '' },
    ...rows.map(row => ({ letters: lay(row), tone: row[4] ?? '' })),
  ];
}
const toneAt = (tone: string, column: number, letter: string) => (column >= 17 && letter !== ' ' ? tone : '');

function Cell({ letter, tone = '', extra = false }: { letter: string; tone?: string; extra?: boolean }) {
  const color = letter === MASCOT ? 'calm' : tone;
  const face = <b>{letter === MASCOT ? <img src={withBasePath('/brand/breeze.webp')} alt="" /> : letter}</b>;
  return (
    <span className={`cell${extra ? ' extra' : ''}`} data-letter={letter} data-tone={color}>
      <span className={`half up ${color}`}>{face}</span>
      <span className={`half down ${color}`}>{face}</span>
    </span>
  );
}

function paint(half: Element, letter: string, tone: string, side: 'up' | 'down') {
  half.className = `half ${side} ${tone}`;
  const face = half.firstElementChild!;
  if (letter === MASCOT) {
    const image = new Image();
    image.src = withBasePath('/brand/breeze.webp');
    image.alt = '';
    face.replaceChildren(image);
  } else face.textContent = letter;
}

// 위쪽 판이 넘어간 뒤 아래쪽 판이 떨어진다.
async function drop(cell: HTMLElement, letter: string, tone: string, duration: number) {
  const [up, down] = cell.children;
  const falling = up.cloneNode(true) as HTMLElement;
  const landing = down.cloneNode(true) as HTMLElement;
  paint(landing, letter, tone, 'down');
  falling.classList.add('turn');
  landing.classList.add('turn');
  paint(up, letter, tone, 'up');
  cell.append(falling, landing);
  const half = duration / 2;
  falling.animate(
    [{ transform: 'rotateX(0)', filter: 'brightness(1)' }, { transform: 'rotateX(-90deg)', filter: 'brightness(.6)' }],
    { duration: half, easing: 'ease-in', fill: 'both' },
  );
  const fall = landing.animate(
    [{ transform: 'rotateX(90deg)', filter: 'brightness(1.25)' }, { transform: 'rotateX(0)', filter: 'brightness(1)' }],
    { duration: half, delay: half, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'both' },
  );
  await fall.finished.catch(() => {});
  paint(down, letter, tone, 'down');
  falling.remove();
  landing.remove();
}

const turns = new WeakMap<HTMLElement, number>();

// 실제 안내판처럼 다른 글자를 몇 장 거쳐 목표 글자에서 멈춘다.
async function flip(cell: HTMLElement, letter: string, tone: string, delay: number, spins: number) {
  const turn = (turns.get(cell) ?? 0) + 1;
  turns.set(cell, turn);
  cell.dataset.letter = letter;
  cell.dataset.tone = tone;
  const hidden = cell.offsetParent === null;
  if (delay && !hidden) await new Promise(resolve => setTimeout(resolve, delay));
  for (let spin = hidden ? 0 : spins; spin >= 0; spin--) {
    if (turns.get(cell) !== turn || !cell.isConnected) return;
    if (spin) await drop(cell, pool[Math.floor(Math.random() * pool.length)], '', 96);
    else await drop(cell, letter, tone, 230);
  }
}

const wide = ['공항 가기 전에  ', `산들 먼저 봐요 ${MASCOT}`];
const narrow = ['공항 가기', '전에 산들', '먼저 봐요'];

export default function FlapHero() {
  const root = useRef<HTMLElement>(null);
  const board = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPaused(true); return; }
    const section = root.current!;
    // 처음 한 번, 제목이 왼쪽부터 차례로 넘어가며 자리를 잡는다.
    section.querySelectorAll('.large').forEach((row, line) => {
      row.querySelectorAll<HTMLElement>('.cell').forEach((cell, column) => {
        const { letter, tone } = cell.dataset;
        if (letter !== ' ') void flip(cell, letter!, tone!, 150 + (line % 3) * 130 + column * 55, 3);
      });
    });
    // 마우스가 지나간 제목 글자는 한 번 넘어갔다 돌아온다.
    const enter = (event: PointerEvent) => {
      const cell = (event.target as Element).closest<HTMLElement>('.large .cell');
      if (!cell || event.pointerType !== 'mouse' || cell.contains(event.relatedTarget as Node | null) || cell.querySelector('.turn')) return;
      void flip(cell, cell.dataset.letter!, cell.dataset.tone!, 0, 1);
    };
    section.addEventListener('pointerover', enter);
    return () => section.removeEventListener('pointerover', enter);
  }, []);

  useEffect(() => {
    if (paused) return;
    const section = root.current!;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(section);
    const timer = setInterval(() => {
      if (!visible || document.hidden) return;
      board.current = (board.current + 1) % boards.length;
      const lines = linesOf(board.current);
      section.querySelectorAll('.small').forEach((row, line) => {
        row.querySelectorAll<HTMLElement>('.cell').forEach((cell, column) => {
          const letter = lines[line].letters[column];
          const tone = toneAt(lines[line].tone, column, letter);
          if (letter !== cell.dataset.letter || tone !== cell.dataset.tone) void flip(cell, letter, tone, line * 90 + column * 24, 2);
        });
      });
    }, HOLD);
    return () => { clearInterval(timer); observer.disconnect(); };
  }, [paused]);

  return (
    <FlapHeroLayout ref={root} aria-labelledby="hero-title">
      <div className="lintel" aria-hidden="true" />
      <h1 id="hero-title" className="sr">공항 가기 전에 산들 먼저 봐요</h1>
      <div aria-hidden="true">
        {wide.map(line => (
          <div key={line} className="row large wide">{[...line].map((letter, i) => <Cell key={i} letter={letter} />)}</div>
        ))}
        {narrow.map(line => (
          <div key={line} className="row large narrow">{[...line].map((letter, i) => <Cell key={i} letter={letter} />)}</div>
        ))}
        {linesOf(0).map(({ letters, tone }, line) => (
          <div key={line} className="row small">
            {letters.map((letter, i) => <Cell key={i} letter={letter} tone={toneAt(tone, i, letter)} extra={i >= 10 && i < 15} />)}
          </div>
        ))}
      </div>
      <div className="fill" aria-hidden="true" />
      <div className="foot">
        <p>
          출발 시각, 보안검색 줄, 주차 빈자리를 한곳에서 확인하세요.
          <small>
            안내판의 정보는 예시예요.{' '}
            <button type="button" onClick={() => setPaused(value => !value)}>{paused ? '안내판 넘기기' : '안내판 멈추기'}</button>
          </small>
        </p>
        <a href="#download-section">앱 다운로드</a>
      </div>
    </FlapHeroLayout>
  );
}
