import React from 'react';
import { soundService } from '@/services/sound.service';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  cyberCorners?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  cyberCorners = false,
  className = '',
  onClick,
  onMouseEnter,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-md',
    md: 'text-sm px-4 py-2 gap-2 rounded-lg',
    lg: 'text-base px-6 py-3 gap-2.5 rounded-xl font-semibold',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-violet hover:from-blue-600 hover:to-purple-600 text-white shadow-cyber-glow-blue border border-cyan-400/20',
    secondary: 'bg-surface-light/80 hover:bg-surface-light text-slate-200 hover:text-white border border-slate-700/60 shadow-sm',
    outline: 'border border-slate-700 hover:border-neon-cyan/50 text-slate-300 hover:text-neon-cyan bg-surface/40 hover:bg-surface-light/50',
    ghost: 'text-slate-400 hover:text-slate-100 hover:bg-surface-light/40 border border-transparent',
    danger: 'bg-rose-950/40 text-rose-300 border border-rose-800/40 hover:bg-rose-900/60',
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundService.playHover();
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      soundService.playClick();
      if (onClick) onClick(e);
    }
  };

  return (
    <button
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${cyberCorners ? 'hud-corner' : ''}
        ${className}
      `}
      disabled={disabled}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </button>
  );
};
