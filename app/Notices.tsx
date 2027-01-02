'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import './notices.css';

const notices = {
  mcp: 'MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요.',
  download: '산들 앱은 출시 준비 중이에요.',
};
type Notice = keyof typeof notices;
const NoticeContext = createContext<((notice: Notice) => void) | null>(null);

export function NoticeProvider({ children }: React.PropsWithChildren) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const showNotice = useCallback((next: Notice) => {
    window.clearTimeout(timer.current);
    setNotice(next);
    timer.current = window.setTimeout(() => setNotice(null), 2200);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <NoticeContext.Provider value={showNotice}>
      {children}
      <div id="ai-toast" role="status" aria-live="polite" className={notice ? 'show' : undefined}>
        {notice && notices[notice]}
      </div>
    </NoticeContext.Provider>
  );
}

type NoticeButtonProps = React.PropsWithChildren<{
  notice: Notice;
  className: string;
  id?: string;
}>;

export function NoticeButton({ notice, children, ...props }: NoticeButtonProps) {
  const showNotice = useContext(NoticeContext);
  if (!showNotice) throw new Error('NoticeButton requires a NoticeProvider');
  return (
    <button type="button" {...props} onClick={() => showNotice(notice)}>
      {children}
    </button>
  );
}
