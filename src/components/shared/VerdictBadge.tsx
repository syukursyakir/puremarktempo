import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { VerdictType } from '@/types';
import { cn } from '@/lib/utils';

interface VerdictBadgeProps {
  verdict: VerdictType;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

const verdictConfig = {
  compliant: {
    icon: CheckCircle2,
    label: 'Compliant',
    color: 'bg-compliant',
    textColor: 'text-white',
    shadowColor: 'shadow-compliant/30'
  },
  conditional: {
    icon: AlertCircle,
    label: 'Conditionally Compliant',
    color: 'bg-conditional',
    textColor: 'text-white',
    shadowColor: 'shadow-conditional/30'
  },

  noncompliant: {
    icon: XCircle,
    label: 'Not Compliant',
    color: 'bg-noncompliant',
    textColor: 'text-white',
    shadowColor: 'shadow-noncompliant/30'
  }
};

const sizeConfig = {
  sm: {
    container: 'w-16 h-16',
    icon: 'w-6 h-6',
    text: 'text-[10px]'
  },
  md: {
    container: 'w-24 h-24',
    icon: 'w-10 h-10',
    text: 'text-xs'
  },
  lg: {
    container: 'w-32 h-32',
    icon: 'w-14 h-14',
    text: 'text-sm'
  }
};

export default function VerdictBadge({ verdict, size = 'lg', animate = false }: VerdictBadgeProps) {
  const config = verdictConfig[verdict];
  const sizes = sizeConfig[size];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-full flex flex-col items-center justify-center gap-1",
        "shadow-lg",
        config.color,
        config.textColor,
        config.shadowColor,
        sizes.container,
        animate && "animate-in zoom-in duration-500"
      )}
      style={{
        boxShadow: `0 4px 20px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255, 255, 255, 0.2)`
      }}
    >
      <Icon className={sizes.icon} />
      <span className={cn("font-manrope font-semibold text-center leading-tight px-2", sizes.text)}>
        {config.label}
      </span>
    </div>
  );
}
