import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { HTMLAttributes, forwardRef } from 'react';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-xl smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-600/60 disabled:opacity-50 disabled:pointer-events-none select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-ocean-900 to-ocean-600 text-white shadow-soft hover:scale-[1.01] active:scale-[0.99]',
        secondary:
          'bg-white/70 glass text-ocean-900 hover:bg-white/80 border border-soft-border',
        ghost: 'bg-transparent text-ocean-900 hover:bg-soft-gray',
      },
      size: {
        md: 'h-12 px-6 text-base font-semibold',
        lg: 'h-14 px-7 text-lg font-bold',
      },
    },
    defaultVariants: { variant: 'primary', size: 'lg' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? (Slot as any) : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    );
  }
);
Button.displayName = 'Button';

export function GlassPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'glass rounded-xl border border-white/30 shadow-glass backdrop-blur-md',
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('rounded-xl bg-white shadow-soft border border-soft-border', className)} {...props} />
  );
}

export function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn('h-2 rounded-full smooth', i < current ? 'bg-ocean-600 w-8' : 'bg-soft-border w-4')}
        />
      ))}
    </div>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full bg-soft-border rounded-full overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full bg-mint smooth" style={{ width: `${value}%` }} />
    </div>
  );
}

