import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full text-[13px] font-medium tracking-[0.02em] whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-charcoal text-ivory hover:bg-ink hover:shadow-[0_14px_40px_-16px_rgba(18,17,16,0.65)]',
        outline: 'border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory',
        light: 'bg-ivory text-charcoal hover:bg-cream',
        ghost: 'text-charcoal hover:bg-charcoal/[0.06]',
        bronze: 'bg-bronze text-white hover:bg-wood',
        link: 'h-auto rounded-none p-0 text-charcoal underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-10 px-5',
        default: 'h-12 px-7',
        lg: 'h-14 px-9 text-sm',
        icon: 'size-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
