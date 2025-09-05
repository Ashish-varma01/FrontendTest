'use client';

import Link from 'next/link';
import AuthControls from './AuthControls';
import ThemeToggle from './ThemeToggle';
import { useWishlist } from './WishlistProvider';
import { useAuth } from './AuthProvider';

export default function Header() {
  const { user } = useAuth();
  const { wishlistCount } = useWishlist();

  return (
    <header className='header'>
      <div className='header-surface'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3'>
          <Link href='/' className='flex items-center gap-3 group relative'>
            <span className='logo-dot group-hover:scale-105 transition-transform' />
            {user && wishlistCount > 0 && (
              <div className='absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-medium rounded-full flex items-center justify-center animate-pulse'>
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </div>
            )}
          </Link>
          <nav className='flex items-center gap-1 sm:gap-2'>
            <Link className='nav-link' href='/market'>
              Market
            </Link>
            <Link className='nav-link' href='/collections'>
              Collections
            </Link>
            {user && (
              <Link className='nav-link' href='/wishlist'>
                Wishlist
              </Link>
            )}
            <Link className='nav-link' href='/create'>
              Create
            </Link>
            <ThemeToggle />
            <AuthControls />
          </nav>
        </div>
      </div>
    </header>
  );
}
