'use client';

import { useWishlist } from './WishlistProvider';
import { useAuth } from './AuthProvider';

interface WishlistButtonProps {
  nftId: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'overlay' | 'inline';
}

export default function WishlistButton({ 
  nftId, 
  className = '', 
  size = 'md',
  variant = 'overlay'
}: WishlistButtonProps) {
  const { user } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!user) {
    return null; // Don't show wishlist button for non-authenticated users
  }

  const isWishlisted = isInWishlist(nftId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking on NFT card
    e.stopPropagation();
    toggleWishlist(nftId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(nftId);
    }
  };

  // Size configurations
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24
  };

  // Variant configurations
  const variantClasses = {
    overlay: 'absolute top-2 right-2 bg-black/40 backdrop-blur-sm border-white/20 hover:bg-black/60',
    inline: 'border'
  };

  const baseClasses = `
    inline-flex items-center justify-center rounded-xl transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-2 focus:ring-offset-transparent
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${variant === 'inline' ? 'bg-white/8 border-white/20 hover:bg-white/12' : ''}
    ${className}
  `;

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={baseClasses}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      type="button"
    >
      <svg
        width={iconSizes[size]}
        height={iconSizes[size]}
        viewBox="0 0 24 24"
        fill={isWishlisted ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-all duration-200 ${
          isWishlisted 
            ? 'text-red-500 scale-110' 
            : 'text-white hover:text-red-400 hover:scale-105'
        }`}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
