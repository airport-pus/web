'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '../src/site-path';

const RAD = Math.PI / 180;
const SEOUL = { lat: 37.55 * RAD, lon: 126.99 };
// 하늘이 도는 것이 눈에 보이도록 실제보다 300배 빠르게 흐른다.
const SPEED = 300;
const VIEW_ALTITUDE = 42 * RAD;

// 별의 색지수(B−V)를 화면 색으로 바꾼다.
function starColor(bv: number) {
  if (bv < 0) return '176,203,255';
  if (bv < .4) return '226,236,255';
  if (bv < .9) return '255,247,232';
  return bv < 1.35 ? '255,222,184' : '255,198,150';
}

export default function NightSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    const main = document.querySelector('main');
    if (!ctx || !main) return;
    const events = new AbortController();
    const { signal } = events;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const opened = Date.now();
    let stars: { sin: number; cos: number; ra: number; mag: number; color: string; phase: number }[] = [];
    let width = 0, height = 0, frame = 0, last = 0, time = 0, loading = false;

    function draw() {
      if (!ctx || !width) return;
      ctx.clearRect(0, 0, width, height);
      const days = (opened + time * 1000 * SPEED) / 86400000 - 10957.5;
      const sidereal = (280.46061837 + 360.98564736629 * days + SEOUL.lon) * RAD;
      const sinLat = Math.sin(SEOUL.lat), cosLat = Math.cos(SEOUL.lat);
      const sinView = Math.sin(VIEW_ALTITUDE), cosView = Math.cos(VIEW_ALTITUDE);
      const scale = Math.max(width * .62, height * .95);
      for (const star of stars) {
        // 적경·적위를 서울의 남쪽 하늘로 옮긴 뒤 평면에 투영한다.
        const hour = sidereal - star.ra;
        const west = star.cos * Math.sin(hour);
        const south = star.cos * Math.cos(hour) * sinLat - star.sin * cosLat;
        const up = star.sin * sinLat + star.cos * Math.cos(hour) * cosLat;
        if (up < 0) continue;
        const depth = 1 + south * cosView + up * sinView;
        if (depth < .5) continue;
        const x = width / 2 + west / depth * scale;
        const y = height * .46 - (up * cosView - south * sinView) / depth * scale;
        if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;
        const light = Math.min(1, Math.max(.3, 1.08 - star.mag * .155));
        const twinkle = reduced.matches ? 1 : 1 - .22 * (1 + Math.sin(time * (1.1 + star.phase) + star.phase * 40)) / 2;
        const radius = Math.max(.65, 2.3 - star.mag * .35);
        const haze = Math.min(1, up * 4);
        if (star.mag < 1.6) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 6);
          glow.addColorStop(0, `rgba(${star.color},${.3 * twinkle * haze})`);
          glow.addColorStop(1, `rgba(${star.color},0)`);
          ctx.fillStyle = glow;
          ctx.fillRect(x - radius * 6, y - radius * 6, radius * 12, radius * 12);
        }
        ctx.fillStyle = `rgba(${star.color},${light * twinkle * haze})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fill();
      }
      if (!reduced.matches) drawAircraft();
    }

    // 34초마다 한 대가 높은 하늘을 가로지른다. 날개등은 켜져 있고 충돌방지등만 깜빡인다.
    function drawAircraft() {
      const t = (time + 5) % 34 / 26;
      if (t > 1 || !ctx) return;
      const size = width < 600 ? .75 : 1;
      const x = -60 + (width + 120) * t;
      const y = height * (.34 - .2 * t) - Math.sin(t * Math.PI) * height * .03;
      const trail = ctx.createLinearGradient(x - 190 * size, y + 12, x, y);
      trail.addColorStop(0, 'rgba(190,214,245,0)');
      trail.addColorStop(1, 'rgba(190,214,245,.26)');
      ctx.strokeStyle = trail;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x - 190 * size, y + 190 * size * .2 * height / width + 6);
      ctx.lineTo(x, y);
      ctx.stroke();
      const lamp = (dx: number, dy: number, radius: number, color: string, alpha: number) => {
        const glow = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, radius * 5);
        glow.addColorStop(0, `rgba(${color},${alpha})`);
        glow.addColorStop(.2, `rgba(${color},${alpha * .55})`);
        glow.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(x + dx - radius * 5, y + dy - radius * 5, radius * 10, radius * 10);
      };
      lamp(-3 * size, -5 * size, 1.3, '255,86,80', .95);
      lamp(-3 * size, 5 * size, 1.3, '92,236,150', .95);
      const beat = time % 1.3;
      if (beat < .07 || (beat > .17 && beat < .24)) lamp(0, 0, 4.2, '255,255,255', 1);
    }

    // 흰 본문에 덮여 있는 동안에는 그리지 않는다.
    const uncovered = () => main.getBoundingClientRect().bottom < innerHeight && !document.hidden;
    function tick(now: number) {
      frame = 0;
      if (!uncovered()) { last = 0; return; }
      if (last) time += Math.min((now - last) / 1000, .05);
      last = now;
      draw();
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    function wake() {
      if (signal.aborted) return;
      if (!loading && main!.getBoundingClientRect().bottom < innerHeight * 3) void load();
      if (!frame && uncovered()) frame = requestAnimationFrame(tick);
    }
    async function load() {
      loading = true;
      try {
        const response = await fetch(withBasePath('/assets/bright-stars.json'), { signal });
        const data: number[] = await response.json();
        for (let i = 0; i < data.length; i += 4) {
          const dec = data[i + 1] * RAD;
          stars.push({ ra: data[i] * RAD, sin: Math.sin(dec), cos: Math.cos(dec), mag: data[i + 2], color: starColor(data[i + 3]), phase: i * .618 % 1 });
        }
        wake();
      } catch { /* 별을 받지 못해도 밤하늘 배경은 남는다. */ }
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
      wake();
    });
    resize.observe(canvas);
    addEventListener('scroll', wake, { passive: true, signal });
    document.addEventListener('visibilitychange', wake, { signal });
    reduced.addEventListener('change', wake, { signal });
    return () => {
      events.abort();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="night" aria-hidden="true" />;
}
