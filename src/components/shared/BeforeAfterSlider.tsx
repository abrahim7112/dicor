import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { cn } from '@/lib/utils';

type BeforeAfterSliderProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
};

export function BeforeAfterSlider({ before, after, beforeAlt, afterAlt, className }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (clientX - rect.left) / rect.width;
    const next = Math.min(92, Math.max(8, (1 - ratio) * 100));
    setPosition(next);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((current) => Math.min(92, current + 4));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((current) => Math.max(8, current - 4));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(8);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(92);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        'group relative aspect-[4/3] w-full touch-pan-y overflow-hidden bg-sand select-none sm:aspect-[16/10]',
        className,
      )}
    >
      <SmartImage
        name={after}
        alt={afterAlt}
        className="absolute inset-0 h-full w-full"
        sizes="(max-width: 1024px) 100vw, 60vw"
      />
      <div
        className="absolute inset-0 will-change-[clip-path]"
        style={{ clipPath: `inset(0 0 0 ${100 - position}%)` }}
      >
        <SmartImage
          name={before}
          alt={beforeAlt}
          className="h-full w-full"
          imgClassName="grayscale-[0.35] brightness-[0.9]"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
        <div className="absolute inset-0 bg-charcoal/10" />
      </div>

      <span className="pointer-events-none absolute end-4 top-4 rounded-full bg-ink/55 px-3 py-1 text-[10px] tracking-[0.2em] text-ivory backdrop-blur-sm">
        قبل
      </span>
      <span className="pointer-events-none absolute start-4 top-4 rounded-full bg-ivory/85 px-3 py-1 text-[10px] tracking-[0.2em] text-charcoal backdrop-blur-sm">
        بعد
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-ivory/90"
        style={{ left: `${100 - position}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label="مقارنة قبل وبعد"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`إظهار ${Math.round(position)}٪ من الصورة قبل التنفيذ`}
        onKeyDown={handleKeyDown}
        className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-ivory/70 bg-ivory text-charcoal shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        style={{ left: `${100 - position}%` }}
      >
        <ChevronsLeftRight className="size-5" />
      </button>
    </div>
  );
}
