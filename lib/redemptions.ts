// lib/redemptions.ts
// Server-only. Spendable Club Points: users.points_balance is what a member has EARNED; what they can spend is
// that minus the cost of everything in reward_redemptions.

import { randomBytes } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { getReward } from '@/lib/rewards';
import { SHOP_OPEN } from '@/lib/site';
import type { Redemption } from '@/components/account/types';
import { createCoupon, wooHasKeys } from '@/lib/woocommerce';

export async function getRedemptions(userId: string): Promise<Redemption[]> {
  const { data, error } = await supabaseAdmin
    .from('reward_redemptions')
    .select('id, reward_id, reward_name, cost, status, code, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Failed to load redemptions:', error.message);
    return [];
  }
  return (data ?? []) as Redemption[];
}

/** Points the member can spend right now: earned minus redeemed. */
export async function getSpendableBalance(userId: string): Promise<number> {
  const [{ data: user }, { data: spent }] = await Promise.all([
    supabaseAdmin.from('users').select('points_balance').eq('id', userId).maybeSingle(),
    supabaseAdmin.from('reward_redemptions').select('cost').eq('user_id', userId),
  ]);
  const used = (spent ?? []).reduce((sum, r) => sum + (r.cost as number), 0);
  return Math.max(0, (user?.points_balance ?? 0) - used);
}

export type RedeemResult =
  | { ok: true; redemption: { id: string; code: string | null; status: 'pending' | 'fulfilled' } }
  | { ok: false; status: number; error: string };

export async function redeemReward(userId: string, rewardId: string): Promise<RedeemResult> {
  const reward = getReward(rewardId);
  if (!reward) return { ok: false, status: 400, error: 'Unknown reward.' };
  if (reward.status !== 'live') return { ok: false, status: 403, error: 'That reward isn’t available yet.' };

  const isCoupon = reward.kind.type === 'coupon';
  if (isCoupon && !SHOP_OPEN) {
    return { ok: false, status: 409, error: 'Discount codes unlock when the merch shop opens.' };
  }
  // Check before spending, so a member never loses points to a store that can't issue the code.
  if (isCoupon && !wooHasKeys()) {
    return { ok: false, status: 503, error: 'Codes are being connected. Please try again soon.' };
  }

  const { data: user } = await supabaseAdmin.from('users').select('email').eq('id', userId).single();
  if (!user) return { ok: false, status: 500, error: 'Could not load your account.' };

  const { data, error } = await supabaseAdmin.rpc('redeem_reward', {
    p_user_id: userId,
    p_reward_id: reward.id,
    p_reward_name: reward.name,
    p_cost: reward.cost,
    p_limit_per_user: reward.limitPerMember ?? null,
  });
  if (error || !data) {
    console.error('redeem_reward failed:', error?.message);
    return { ok: false, status: 500, error: 'Could not redeem that reward. Please try again.' };
  }

  const result = data as { ok: boolean; id?: string; error?: string };
  if (!result.ok || !result.id) {
    if (result.error === 'insufficient') return { ok: false, status: 403, error: 'Not enough Club Points yet.' };
    if (result.error === 'limit') return { ok: false, status: 409, error: 'You’ve already redeemed this reward.' };
    return { ok: false, status: 500, error: 'Could not redeem that reward.' };
  }

  // Coupon rewards are delivered straight away. If the store call fails the redemption stays "pending"
  // (the member sees it as processing) and can be fulfilled by hand.
  if (reward.kind.type === 'coupon') {
    const code = `GBR-${randomBytes(5).toString('hex').toUpperCase()}`;
    try {
      await createCoupon({
        code,
        email: user.email,
        ...('amountOff' in reward.kind ? { amountOff: reward.kind.amountOff } : { freeShipping: true }),
      });
      await supabaseAdmin
        .from('reward_redemptions')
        .update({ code, status: 'fulfilled', fulfilled_at: new Date().toISOString() })
        .eq('id', result.id);
      return { ok: true, redemption: { id: result.id, code, status: 'fulfilled' } };
    } catch (err) {
      console.error('Coupon creation failed for redemption', result.id, err);
    }
  }

  return { ok: true, redemption: { id: result.id, code: null, status: 'pending' } };
}
