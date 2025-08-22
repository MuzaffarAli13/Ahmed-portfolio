import { ReactNode, useRef } from 'react';
import { Link } from 'wouter';
import { useMagnetic } from '../hooks/useMagnetic';

interface CTAButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
  className?: string;
  disabled?: boolean;
  'data-testid'?: string;
}

const variants = {
  primary: 'gradient-ocean text-white shadow-lg hover:shadow-xl animate-pulse-glow',
  secondary: 'gradient-aurora text-white shadow-lg hover:shadow-xl',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function CTAButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  disabled = false,
  'data-testid': testId,
}: CTAButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const baseClasses = `magnetic-btn inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          ref={anchorRef}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          data-testid={testId}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href}>
        <a ref={anchorRef} className={baseClasses} data-testid={testId}>
          {children}
        </a>
      </Link>
    );
  }

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      data-testid={testId}
    >
      {children}
    </button>
  );
}
