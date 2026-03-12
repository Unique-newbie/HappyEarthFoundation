import { NextResponse } from 'next/server';
import { allCampaigns } from '@/data/placeholder';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  if (slug) {
    const campaign = allCampaigns.find((c) => c.slug === slug);
    if (!campaign) return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    return NextResponse.json(campaign);
  }

  let campaigns = allCampaigns;
  if (category && category !== 'All') {
    campaigns = campaigns.filter((c) => c.category === category);
  }

  return NextResponse.json({ campaigns, total: campaigns.length });
}
