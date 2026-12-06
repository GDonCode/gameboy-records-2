// app/api/rewards/redeem/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { redeemReward } from '@/lib/redemptions';
import { rateLimited, tooManyRequests } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!session?.user || !userId || session.user.role !== 'user') {
    return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
  }
  if (rateLimited(request, 'redeem', 20, 10 * 60_000)) return tooManyRequests();

  const body = await request.json().catch(() => null);
  const rewardId = body?.rewardId;
  if (typeof rewardId !== 'string' || !rewardId) {
    return NextResponse.json({ error: 'rewardId is required.' }, { status: 400 });
  }

  const result = await redeemReward(userId, rewardId);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ success: true, redemption: result.redemption });
}
