import React, { useState } from 'react';
import { portfolioData } from '@/data/portfolio.data';

interface ProfileAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'hero';
  fallbackToInitials?: boolean;
  eager?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProfileAvatarProps['size']>, string> = {
  xs: 'w-7 h-7 rounded-lg text-xs',
  sm: 'w-10 h-10 rounded-xl text-sm',
  md: 'w-14 h-14 rounded-2xl text-lg',
  lg: 'w-20 h-20 rounded-2xl text-2xl',
  hero: 'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl text-xl sm:text-2xl',
};

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  size = 'lg',
  fallbackToInitials = true,
  eager = false,
  className = '',
}) => {
  const { profile } = portfolioData;
  const [imgFailed, setImgFailed] = useState(false);

  const hasValidPhoto = Boolean(profile.photoUrl && !imgFailed);

  if (!hasValidPhoto && !fallbackToInitials) {
    return null;
  }

  const sizeClass = SIZE_CLASSES[size];

  if (hasValidPhoto) {
    return (
      <img
        src={profile.photoUrl}
        alt={profile.name}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setImgFailed(true)}
        className={`${sizeClass} object-cover object-[50%_20%] border-2 border-white shadow-soft ring-2 ring-blue/25 shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} bg-gradient-to-br from-blue via-violet to-coral flex items-center justify-center text-white font-heading font-extrabold shadow-soft shrink-0 ${className}`}
      aria-label={`${profile.name} initials`}
    >
      {profile.initials}
    </div>
  );
};
