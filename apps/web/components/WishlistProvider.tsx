'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useAuth } from './AuthProvider';

interface WishlistContextType {
  wishlistItems: string[];
  isInWishlist: (nftId: string) => boolean;
  addToWishlist: (nftId: string) => void;
  removeFromWishlist: (nftId: string) => void;
  toggleWishlist: (nftId: string) => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlistItems: [],
  isInWishlist: () => false,
  addToWishlist: () => {},
  removeFromWishlist: () => {},
  toggleWishlist: () => {},
  wishlistCount: 0,
});

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);

  // Load wishlist from localStorage when user changes
  useEffect(() => {
    if (user?.id) {
      try {
        const stored = localStorage.getItem(`wishlist_${user.id}`);
        if (stored) {
          const items = JSON.parse(stored);
          setWishlistItems(Array.isArray(items) ? items : []);
        } else {
          setWishlistItems([]);
        }
      } catch (error) {
        console.error('Error loading wishlist:', error);
        setWishlistItems([]);
      }
    } else {
      // Clear wishlist when user logs out
      setWishlistItems([]);
    }
  }, [user?.id]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (user?.id) {
      try {
        localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(wishlistItems));
      } catch (error) {
        console.error('Error saving wishlist:', error);
      }
    }
  }, [wishlistItems, user?.id]);

  const isInWishlist = (nftId: string): boolean => {
    return wishlistItems.includes(nftId);
  };

  const addToWishlist = (nftId: string) => {
    if (!user?.id) return;
    setWishlistItems(prev => {
      if (!prev.includes(nftId)) {
        return [...prev, nftId];
      }
      return prev;
    });
  };

  const removeFromWishlist = (nftId: string) => {
    if (!user?.id) return;
    setWishlistItems(prev => prev.filter(id => id !== nftId));
  };

  const toggleWishlist = (nftId: string) => {
    if (!user?.id) return;
    if (isInWishlist(nftId)) {
      removeFromWishlist(nftId);
    } else {
      addToWishlist(nftId);
    }
  };

  const value: WishlistContextType = {
    wishlistItems,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    wishlistCount: wishlistItems.length,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
