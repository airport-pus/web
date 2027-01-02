'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '../src/site-path';
import { NoticeButton } from './Notices';
import './site-header.css';

export default function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let previousY = Math.max(0, window.scrollY);

    const updateHeader = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - previousY;
      const pastHeader = currentY > 60;
      if (header.dataset.scrolled !== String(pastHeader)) {
        header.dataset.scrolled = String(pastHeader);
      }
      // Ignore small trackpad movements until they add up to a deliberate scroll.
      if (pastHeader && Math.abs(delta) < 8) return;
      header.dataset.hidden = String(pastHeader && delta > 0);
      previousY = currentY;
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <header ref={headerRef} className="top">
      <div className="shell">
        <a className="brand" href="#" aria-label="산들 홈">
          <img
            className="brand-wordmark"
            src={withBasePath('/brand/wordmark.svg')}
            alt=""
            width="142"
            height="21"
          />
        </a>
        <nav aria-label="주요 메뉴">
          <NoticeButton notice="mcp" id="mcp-button" className="mcp-connect">
            MCP
          </NoticeButton>
          <NoticeButton notice="download" className="app-download">
            앱 다운로드
          </NoticeButton>
        </nav>
      </div>
    </header>
  );
}
