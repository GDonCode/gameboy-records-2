// components/account/RewardsShop.tsx
import { Clock, Disc3, Gift, MessageCircle, Image as ImageIcon, Shirt, Sticker, Tag, Ticket, Truck, Zap, type LucideIcon } from 'lucide-react';
import { REWARDS, REWARD_CATEGORIES, type Reward, type RewardIcon } from '@/lib/rewards';
import { SHOP_OPEN } from '@/lib/site';
import RedeemButton from './RedeemButton';
import type { Redemption } from './types';

const ICONS: Record<RewardIcon, LucideIcon> = {
  tag: Tag,
  shipping: Truck,
  sticker: Sticker,
  track: Disc3,
  tee: Shirt,
  ticket: Ticket,
  early: Zap,
  credit: Gift,
  poster: ImageIcon,
  chat: MessageCircle,
};

const MONO = { fontFamily: "'Poppins_semibold', sans-serif" };
const BODY = { fontFamily: "'Poppins', sans-serif" };

function RewardCard({ reward, points, redeemedCount }: { reward: Reward; points: number; redeemedCount: number }) {
  const Icon = ICONS[reward.icon];
  const soon = reward.status === 'soon';
  const needsShop = reward.kind.type === 'coupon' && !SHOP_OPEN;
  const maxed = reward.limitPerMember !== undefined && redeemedCount >= reward.limitPerMember;
  const affordable = points >= reward.cost;

  let action: React.ReactNode;
  if (soon) {
    action = (
      <span className="flex items-center gap-1 text-[0.65em] tracking-[0.15em] text-[#0B0A07]/55" style={MONO}>
        <Clock className="w-3 h-3" /> COMING SOON
      </span>
    );
  } else if (maxed) {
    action = <span className="text-[0.65em] tracking-[0.15em] text-[#05652E]" style={MONO}>REDEEMED</span>;
  } else if (needsShop) {
    action = <span className="text-[0.65em] text-center text-[#0B0A07]/60" style={BODY}>Unlocks when the shop opens</span>;
  } else if (!affordable) {
    action = (
      <span className="text-[0.65em] text-[#0B0A07]/60" style={BODY}>
        {(reward.cost - points).toLocaleString('en-US')} pts to go
      </span>
    );
  } else {
    action = <RedeemButton rewardId={reward.id} name={reward.name} cost={reward.cost} />;
  }

  return (
    <li
      className={`flex flex-col items-center gap-2 border px-3 pt-4 pb-3 text-center ${
        soon || !affordable ? 'border-[#0B0A07]/15 bg-[#F5F5F5]' : 'border-[#067F3A] bg-white shadow-[4px_4px_0_#E2BA0A]'
      }`}
    >
      <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white border-2 border-[#0B0A07]/10">
        <Icon className={`w-5 h-5 ${soon || !affordable ? 'text-[#0B0A07]/40' : 'text-[#067F3A]'}`} strokeWidth={2} />
      </span>
      <span className="text-[0.85em] leading-tight text-[#0B0A07]" style={BODY}>{reward.name}</span>
      <span className="text-[0.75em] text-[#0B0A07]/65" style={BODY}>{reward.description}</span>
      <span className="text-[0.8em] text-[#05652E]" style={MONO}>{reward.cost.toLocaleString('en-US')} PTS</span>
      <div className="mt-auto pt-1 flex min-h-8 items-center">{action}</div>
    </li>
  );
}

export default function RewardsShop({ points, redemptions }: { points: number; redemptions: Redemption[] }) {
  const countFor = (id: string) => redemptions.filter((r) => r.reward_id === id).length;

  return (
    <div className="flex flex-col gap-8">
      {REWARD_CATEGORIES.map((cat) => {
        const items = REWARDS.filter((r) => r.category === cat.id);
        if (!items.length) return null;
        return (
          <div key={cat.id} className="flex flex-col gap-3">
            <h3 className="text-[0.8em] tracking-[0.2em] text-[#0B0A07]/60 uppercase" style={MONO}>{cat.label}</h3>
            <ul className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map((r) => (
                <RewardCard key={r.id} reward={r} points={points} redeemedCount={countFor(r.id)} />
              ))}
            </ul>
          </div>
        );
      })}

      {redemptions.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[0.8em] tracking-[0.2em] text-[#0B0A07]/60 uppercase" style={MONO}>Your redeemed rewards</h3>
          <ul className="list-none p-0 m-0 divide-y divide-[#0B0A07]/10 border-y border-[#0B0A07]/10">
            {redemptions.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3" style={BODY}>
                <span>
                  <span className="block text-[0.9em] text-[#0B0A07]">{r.reward_name}</span>
                  <span className="block text-[0.75em] text-[#0B0A07]/60">
                    {new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {r.cost.toLocaleString('en-US')} pts
                  </span>
                </span>
                {r.code ? (
                  <span className="select-all border border-dashed border-[#067F3A] bg-[#E6F3EB] px-3 py-1 text-[0.85em] tracking-[0.1em] text-[#05652E]" style={MONO}>
                    {r.code}
                  </span>
                ) : (
                  <span className="text-[0.7em] tracking-[0.15em] text-[#0B0A07]/60" style={MONO}>
                    {r.status === 'fulfilled' ? 'DELIVERED' : 'PROCESSING'}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
