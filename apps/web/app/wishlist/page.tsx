'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { useWishlist } from '@/components/WishlistProvider';
import NFTCard from '@/components/NFTCard';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function WishlistPage() {
  const { user } = useAuth();
  const { wishlistItems, wishlistCount } = useWishlist();
  const [nfts, setNfts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    if (wishlistItems.length === 0) {
      setNfts([]);
      setLoading(false);
      return;
    }

    const fetchWishlistNfts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch NFT details for each wishlisted item
        const nftPromises = wishlistItems.map(async (nftId) => {
          try {
            const response = await apiFetch(`/nfts/${nftId}`);
            if (response.ok) {
              const data = await response.json();
              return data.nft;
            }
            return null;
          } catch (error) {
            console.error(`Error fetching NFT ${nftId}:`, error);
            return null;
          }
        });

        const fetchedNfts = await Promise.all(nftPromises);
        const validNfts = fetchedNfts.filter(nft => nft !== null);
        setNfts(validNfts);
      } catch (error) {
        console.error('Error fetching wishlist NFTs:', error);
        setError('Failed to load wishlist items');
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistNfts();
  }, [user, wishlistItems]);

  if (!user) {
    return (
      <div className='space-y-6'>
        <div className='card p-6 text-center'>
          <h1 className='text-2xl md:text-3xl font-semibold text-default mb-4'>My Wishlist</h1>
          <div className='text-muted mb-6'>
            Please sign in to view your wishlist
          </div>
          <Link href='/auth/login' className='btn btn-primary'>
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className='card p-4 md:p-6'>
        <div className='flex items-center justify-between gap-3'>
          <h1 className='text-xl md:text-2xl font-semibold'>My Wishlist</h1>
          <div className='text-sm text-muted'>
            {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'}
          </div>
        </div>
      </div>

      {loading && (
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='card p-2 animate-pulse'>
              <div className='rounded-xl w-full aspect-square bg-white/10' />
              <div className='h-4 bg-white/10 rounded mt-3 w-3/4' />
              <div className='h-3 bg-white/10 rounded mt-2 w-1/2' />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className='card p-6 text-center'>
          <div className='text-red-400 mb-4'>{error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className='btn btn-ghost'
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && nfts.length > 0 && (
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
          {nfts.map((nft) => (
            <NFTCard key={nft._id} nft={nft} />
          ))}
        </div>
      )}

      {!loading && !error && nfts.length === 0 && (
        <div className='card p-8 text-center'>
          <div className='text-6xl mb-4'>💝</div>
          <h2 className='text-xl font-semibold text-default mb-2'>Your wishlist is empty</h2>
          <div className='text-muted mb-6'>
            Start exploring and add NFTs to your wishlist by clicking the heart icon
          </div>
          <Link href='/market' className='btn btn-primary'>
            Explore Market
          </Link>
        </div>
      )}
    </div>
  );
}
