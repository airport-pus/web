export function mountNotices() {
  const toast = document.getElementById('ai-toast');
  if (!toast) return;

  const events = new AbortController();
  let timer: ReturnType<typeof setTimeout>;
  const hide = () => {
    toast.classList.remove('show');
    toast.textContent = '';
  };

  const bindNotice = (selector: string, message: string) => {
    const show = () => {
      clearTimeout(timer);
      toast.textContent = message;
      toast.classList.add('show');
      timer = setTimeout(hide, 2200);
    };
    for (const button of document.querySelectorAll(selector)) {
      button.addEventListener('click', show, { signal: events.signal });
    }
  };

  bindNotice('.mcp-connect', 'MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요.');
  bindNotice('.app-download', '산들 앱은 출시 준비 중이에요.');

  return () => {
    events.abort();
    clearTimeout(timer);
    hide();
  };
}
