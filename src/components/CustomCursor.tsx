import React, { useEffect, useState } from 'react';

interface CustomCursorProps {
  cursorText?: string;
  isHovered?: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [targetPosition, setTargetPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    // Check if device is touch screen
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsEnabled(false);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setTargetPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, [data-cursor]');
      if (interactiveEl) {
        setIsPointer(true);
        const customText = interactiveEl.getAttribute('data-cursor');
        setCursorText(customText || '');
      } else {
        setIsPointer(false);
        setCursorText('');
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  // Smooth lerp trailing effect for secondary ring
  useEffect(() => {
    if (!isEnabled) return;
    let animationFrameId: number;

    const loop = () => {
      setPosition(prev => ({
        x: prev.x + (targetPosition.x - prev.x) * 0.22,
        y: prev.y + (targetPosition.y - prev.y) * 0.22,
      }));
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [targetPosition, isEnabled]);

  if (!isEnabled || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer follow ring */}
      <div
        className={`fixed -top-3 -left-3 rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center ${
          cursorText
            ? 'w-16 h-16 bg-[#F4F4F0] text-black border-transparent shadow-lg'
            : isPointer
            ? 'w-10 h-10 border border-[#F4F4F0]/60 bg-[#F4F4F0]/10 backdrop-blur-[1px]'
            : 'w-6 h-6 border border-[#AAAAAA]/40 bg-transparent'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursorText && (
          <span className="font-mono-custom text-[10px] font-semibold tracking-wider uppercase text-black select-none">
            {cursorText}
          </span>
        )}
      </div>

      {/* Tiny precise center dot */}
      {!cursorText && (
        <div
          className={`fixed -top-1 -left-1 w-2 h-2 rounded-full bg-[#F4F4F0] transition-transform duration-75 ${
            isPointer ? 'scale-50 opacity-80' : 'scale-100 opacity-100'
          }`}
          style={{
            transform: `translate3d(${targetPosition.x}px, ${targetPosition.y}px, 0) translate(-50%, -50%)`,
          }}
        />
      )}
    </div>
  );
};
