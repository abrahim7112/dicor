import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase',
  {
    variants: {
      variant: {
        default: 'border-charcoal/15 bg-charcoal/[0.04] text-charcoal/75',
        bronze: 'border-bronze/30 bg-bronze/10 text-wood',
        light: 'border-ivory/30 bg-ivory/10 text-ivory/85 backdrop-blur-sm',
        solid: 'border-charcoal bg-charcoal text-ivory',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
