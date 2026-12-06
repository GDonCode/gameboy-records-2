// lib/rewards.ts
// The Club Points rewards catalogue. Points are spendable: a member's balance is what they've earned minus
// what they've redeemed (see lib/redemptions.ts).
//
// Only rewards marked `live` can be redeemed. Everything else shows as "Coming soon" and is refused by the
// server, so nothing is offered that the label can't deliver yet. To launch one, set `status: 'live'` (and
// for anything that isn't a coupon, be ready to fulfil it by hand: redemptions show up as "pending" in the
// reward_redemptions table until you mark them fulfilled).
//
// Costs assume POINTS_PER_DOLLAR (lib/club.ts) = 10, so a $5 coupon at 750 points is about 6.7% back.

export type RewardCategory = 'discounts' | 'music' | 'merch' | 'experiences';

export type RewardIcon = 'tag' | 'shipping' | 'sticker' | 'track' | 'tee' | 'ticket' | 'early' | 'credit' | 'poster' | 'chat';

/** How a redemption is delivered. `coupon` issues a one-use WooCommerce code; `manual` is handled by hand. */
export type RewardKind =
  | { type: 'coupon'; amountOff: number }
  | { type: 'coupon'; freeShipping: true }
  | { type: 'manual' };

export interface Reward {
  id: string;
  name: string;
  description: string;
  category: RewardCategory;
  cost: number;
  icon: RewardIcon;
  status: 'live' | 'soon';
  kind: RewardKind;
  /** How many times one member can redeem it. Omit for no limit. */
  limitPerMember?: number;
}

export const REWARD_CATEGORIES: { id: RewardCategory; label: string }[] = [
  { id: 'discounts', label: 'Discounts' },
  { id: 'music', label: 'Music' },
  { id: 'merch', label: 'Merch' },
  { id: 'experiences', label: 'Experiences' },
];

export const REWARDS: Reward[] = [
  // Discounts: coupons only, no inventory needed.
  { id: 'off-5', name: '$5 Off Merch', description: 'One-use code for your next order', category: 'discounts', cost: 750, icon: 'tag', status: 'live', kind: { type: 'coupon', amountOff: 5 } },
  { id: 'free-shipping', name: 'Free Shipping', description: 'One-use code, any merch order', category: 'discounts', cost: 600, icon: 'shipping', status: 'live', kind: { type: 'coupon', freeShipping: true } },
  { id: 'off-10', name: '$10 Off Merch', description: 'One-use code for your next order', category: 'discounts', cost: 1500, icon: 'tag', status: 'live', kind: { type: 'coupon', amountOff: 10 } },
  { id: 'off-25', name: '$25 Off Merch', description: 'One-use code for your next order', category: 'discounts', cost: 3500, icon: 'tag', status: 'live', kind: { type: 'coupon', amountOff: 25 } },

  // Everything below needs something made or arranged first. Flip to 'live' when it's ready.
  { id: 'wallpapers', name: 'Wallpaper Pack', description: 'Phone and desktop art', category: 'music', cost: 200, icon: 'poster', status: 'soon', kind: { type: 'manual' }, limitPerMember: 1 },
  { id: 'exclusive-track', name: 'Exclusive Track', description: 'Unreleased song download', category: 'music', cost: 800, icon: 'track', status: 'soon', kind: { type: 'manual' }, limitPerMember: 1 },
  { id: 'early-listen', name: 'Early Listen', description: 'Hear the next single before release', category: 'music', cost: 500, icon: 'early', status: 'soon', kind: { type: 'manual' } },
  { id: 'sticker-pack', name: 'Sticker Pack', description: 'Gameboy Records sticker sheet', category: 'merch', cost: 500, icon: 'sticker', status: 'soon', kind: { type: 'manual' } },
  { id: 'early-drop', name: 'Early Drop Access', description: 'Shop a new drop before it opens', category: 'merch', cost: 1000, icon: 'early', status: 'soon', kind: { type: 'manual' } },
  { id: 'limited-tee', name: 'Limited Tee', description: 'Members-only drop', category: 'merch', cost: 6000, icon: 'tee', status: 'soon', kind: { type: 'manual' } },
  { id: 'shoutout', name: 'Shoutout', description: 'A name check from Alexx A-Game', category: 'experiences', cost: 3000, icon: 'chat', status: 'soon', kind: { type: 'manual' } },
  { id: 'vip-show', name: 'VIP Show Pass', description: 'Priority entry at a live show', category: 'experiences', cost: 8000, icon: 'ticket', status: 'soon', kind: { type: 'manual' } },
];

export function getReward(id: string): Reward | undefined {
  return REWARDS.find((r) => r.id === id);
}

export function liveRewards(): Reward[] {
  return REWARDS.filter((r) => r.status === 'live');
}
