import { fetchJSON } from '@/lib/api';
import NFTDetailClient from './NFTDetailClient';

export default async function NFTDetailPage({ params }: { params: { id: string } }) {
  const data = await fetchJSON(`/nfts/${params.id}`, { cache: 'no-store' });
  const nft = data.nft;
  const history = data.history || [];

  return <NFTDetailClient nft={nft} history={history} />;
}