'use client';

export default function FooterWordmark() {
  return (
    <div
      className="footer-wordmark"
      aria-hidden="true"
      onPointerMove={({ currentTarget, nativeEvent }) => {
        if (nativeEvent.pointerType === 'touch') return;
        const { offsetX, offsetY } = nativeEvent;
        currentTarget.style.setProperty('--spot', `${offsetX}px, ${offsetY}px`);
      }}
    />
  );
}
