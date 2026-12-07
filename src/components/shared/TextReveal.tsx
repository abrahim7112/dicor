import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  once?: boolean;
};

export function TextReveal({ text, className, delay = 0, as = 'span', once = true }: TextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(' ');
  const Comp = motion[as];

  if (reduced) {
    return <Comp className={className}>{text}</Comp>;
  }

  return (
    <Comp
      className={cn('inline', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-8% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            aria-hidden="true"
            className="inline-block"
            variants={{
              hidden: { y: '110%' },
              show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
