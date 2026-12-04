// components/account/HomeTab.tsx
import { Check, Disc3, Gift, Lock, Shirt, Sticker, Tag, Ticket, Truck, type LucideIcon } from 'lucide-react';
import { REWARD_TIERS, getRewardProgress, type RewardTier } from '@/lib/rewards';
import { SHOP_OPEN } from '@/lib/site';
import { WELCOME_DISCOUNT_PERCENT } from '@/lib/club';
import { Card } from './Panel';
import ClaimButton from './ClaimButton';
import QuestsPanel from './QuestsPanel';
import type { AccountTab, AccountUser, QuestStatus, RewardClaim } from './types';

const TIER_ICONS: Record<RewardTier['icon'], LucideIcon> = {
  sticker: Sticker,
  shipping: Truck,
  discount: Tag,
  track: Disc3,
  tee: Shirt,
  ticket: Ticket,
};

const SEMI = { fontFamily: "'Poppins_semibold', sans-serif" } as const;
const BODY = { fontFamily: "'Poppins', sans-serif" } as const;
const SEGMENTS = 12;

type TierState = 'unlocked' | 'next' | 'locked';

function SectionTitle({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
      <h2 className="m-0 text-[1.5em] uppercase tracking-[0.03em] text-white [text-shadow:3px_3px_0_#0B0A07]" style={SEMI}>
        {title}
      </h2>
      {hint && (
        <p className="m-0 text-[0.9em] text-white/85" style={BODY}>
          {hint}
        </p>
      )}
    </div>
  );
}

/** Twelve LCD-style cells that fill as the player nears the next reward. */
function SegmentBar({ filled }: { filled: number }) {
  return (
    <div className="flex gap-1" role="presentation" aria-hidden="true">
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <span
          key={i}
          className={`h-5 flex-1 border-2 border-[#E2BA0A] ${i < filled ? 'bg-[#E2BA0A]' : 'bg-transparent'}`}
        />
      ))}
    </div>
  );
}

function RewardCartridge({ tier, state, claim }: { tier: RewardTier; state: TierState; claim?: RewardClaim }) {
  const Icon = TIER_ICONS[tier.icon];
  const look =
    state === 'unlocked'
      ? 'bg-[#067F3A] text-white shadow-[5px_5px_0_#0B0A07]'
      : state === 'next'
        ? 'bg-[#F3F1E6] text-[#0B0A07] shadow-[5px_5px_0_#E2BA0A] ring-4 ring-[#E2BA0A]'
        : 'bg-[#F3F1E6]/80 text-[#0B0A07]/60 border-dashed shadow-[5px_5px_0_rgba(11,10,7,0.5)]';

  return (
    <li className={`relative flex flex-col gap-3 border-[3px] border-[#0B0A07] p-4 ${look}`}>
      {state === 'next' && (
        <span
          className="absolute -top-3 left-3 border-2 border-[#0B0A07] bg-[#E2BA0A] px-2 py-0.5 text-[0.65em] leading-none tracking-[0.2em] text-[#0B0A07]"
          style={SEMI}
        >
          NEXT UP
        </span>
      )}

      <div className="flex items-start justify-between">
        <span className="text-[2.2em] leading-none tracking-tight" style={SEMI}>
          <span className="mr-1 text-[0.35em] tracking-[0.2em] opacity-70">LV</span>
          {tier.level}
        </span>
        {state === 'unlocked' ? (
          <Check className="h-6 w-6 text-[#E2BA0A]" strokeWidth={3.5} aria-hidden="true" />
        ) : state === 'locked' ? (
          <Lock className="h-5 w-5 opacity-70" strokeWidth={2.5} aria-hidden="true" />
        ) : null}
      </div>

      <span className="flex h-14 w-14 items-center justify-center border-[3px] border-[#0B0A07] bg-white text-[#0B0A07]">
        <Icon className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
      </span>

      <div className="flex flex-1 flex-col gap-0.5">
        <span className="leading-tight" style={SEMI}>
          {tier.name}
        </span>
        <span className="text-[0.75em] tracking-[0.12em] opacity-80" style={SEMI}>
          {tier.points.toLocaleString('en-US')} PTS
        </span>
      </div>

      {state === 'unlocked' &&
        (claim ? (
          <span className="self-start border-2 border-[#0B0A07] bg-white px-2 py-1 text-[0.65em] leading-none tracking-[0.18em] text-[#0B0A07]" style={SEMI}>
            {claim.status === 'fulfilled' ? 'DELIVERED' : 'CLAIMED'}
          </span>
        ) : (
          <ClaimButton level={tier.level} />
        ))}

      <span className="sr-only">
        {state === 'unlocked' ? 'Unlocked' : state === 'next' ? 'Next reward' : 'Locked'}. {tier.description}.
      </span>
    </li>
  );
}

export default function HomeTab({
  user,
  memberSince,
  quests,
  claims,
  onSelectTab,
}: {
  user: AccountUser;
  memberSince: string;
  quests: QuestStatus[];
  claims: RewardClaim[];
  onSelectTab: (tab: AccountTab) => void;
}) {
  const progress = getRewardProgress(user.points_balance);
  const firstName = user.display_name.split(' ')[0] || user.display_name;
  const totalTiers = REWARD_TIERS.length;
  const unclaimedCount = REWARD_TIERS.filter(
    (t) => progress.points >= t.points && !claims.some((c) => c.level === t.level)
  ).length;

  const prevPoints = progress.unlockedCount > 0 ? REWARD_TIERS[progress.unlockedCount - 1].points : 0;
  const filled = progress.nextTier
    ? Math.min(SEGMENTS, Math.floor(((progress.points - prevPoints) / (progress.nextTier.points - prevPoints)) * SEGMENTS))
    : SEGMENTS;

  return (
    <div className="flex flex-col gap-10">
      {/* Player card + points */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card tone="ink" className="flex min-w-0 flex-col gap-7 p-6 md:p-8 lg:col-span-7">
          <div className="flex items-center gap-4">
            <span
              className="flex h-16 w-16 shrink-0 items-center justify-center border-[3px] border-white bg-[#E2BA0A] text-[1.9em] leading-none text-[#0B0A07]"
              style={SEMI}
              aria-hidden="true"
            >
              {firstName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[0.7em] tracking-[0.25em] text-[#E2BA0A]" style={SEMI}>
                PLAYER 1 · GAMEBOY REWARDS
              </p>
              <h1 className="m-0 text-[1.9em] uppercase leading-tight break-words" style={SEMI}>
                Welcome back, {firstName}
              </h1>
              <p className="m-0 text-[0.85em] text-white/70" style={BODY}>
                Member since {memberSince}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[0.75em] tracking-[0.2em] text-[#E2BA0A]" style={SEMI}>
                LEVEL {progress.unlockedCount} / {totalTiers}
              </span>
              <span className="text-right text-[0.85em] text-white/85" style={BODY}>
                {progress.nextTier
                  ? `${progress.pointsToNext.toLocaleString('en-US')} pts to ${progress.nextTier.name}`
                  : 'Max level reached'}
              </span>
            </div>
            <SegmentBar filled={filled} />
          </div>
        </Card>

        <Card tone="yellow" className="flex min-w-0 flex-col justify-between gap-6 p-6 md:p-8 lg:col-span-5">
          <span className="text-[0.75em] tracking-[0.25em]" style={SEMI}>
            CLUB POINTS
          </span>
          <span className="text-[4.5em] leading-[0.9] tracking-tight" style={SEMI}>
            {progress.points.toLocaleString('en-US')}
          </span>
          <div className="flex items-center justify-between gap-4 border-t-[3px] border-[#0B0A07] pt-4 text-[0.85em]" style={BODY}>
            <span>
              <span style={SEMI}>{progress.unlockedCount}</span> of {totalTiers} unlocked
            </span>
            <span className="text-right">
              Next: <span style={SEMI}>{progress.nextTier ? progress.nextTier.name : 'All unlocked'}</span>
            </span>
          </div>
        </Card>
      </div>

      {/* Welcome offer, shaped like a coupon */}
      {!SHOP_OPEN && (
        <div className="flex border-[3px] border-[#0B0A07] bg-[#F3F1E6] shadow-[6px_6px_0_#0B0A07]" role="status">
          <div className="flex w-28 shrink-0 flex-col items-center justify-center bg-[#E2BA0A] py-4 text-[#0B0A07]">
            <span className="text-[2.2em] leading-none" style={SEMI}>
              {WELCOME_DISCOUNT_PERCENT}%
            </span>
            <span className="text-[0.7em] tracking-[0.3em]" style={SEMI}>
              OFF
            </span>
          </div>
          <div className="flex flex-1 items-center gap-3 border-l-[3px] border-dashed border-[#0B0A07] px-5 py-4">
            <Gift className="hidden h-6 w-6 shrink-0 text-[#067F3A] sm:block" strokeWidth={2.25} aria-hidden="true" />
            <p className="m-0 text-[0.95em] text-[#0B0A07]" style={BODY}>
              Your first order in the first merch drop is reserved for you. It&apos;s applied at checkout, no code needed.
            </p>
          </div>
        </div>
      )}

      {/* Reward pass */}
      <section className="flex flex-col gap-6">
        <SectionTitle title="Reward Pass" hint="Earn points on merch and level up to unlock rewards." />

        {unclaimedCount > 0 && (
          <div
            className="flex items-center gap-3 border-[3px] border-[#0B0A07] bg-[#E2BA0A] px-4 py-3 text-[#0B0A07] shadow-[4px_4px_0_#0B0A07]"
            role="status"
          >
            <Gift className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            <span style={SEMI}>
              {unclaimedCount} {unclaimedCount === 1 ? 'reward is' : 'rewards are'} ready to claim
            </span>
          </div>
        )}

        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 md:grid-cols-3 xl:grid-cols-6">
          {REWARD_TIERS.map((tier, i) => {
            const state: TierState = i < progress.unlockedCount ? 'unlocked' : i === progress.unlockedCount ? 'next' : 'locked';
            return <RewardCartridge key={tier.level} tier={tier} state={state} claim={claims.find((c) => c.level === tier.level)} />;
          })}
        </ul>
      </section>

      {/* Missions + how to earn */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <QuestsPanel quests={quests} email={user.email} onSelectTab={onSelectTab} />
        </div>

        {/* How it works — PLACEHOLDER copy until the earning rules are decided */}
        <section className="flex min-w-0 flex-col gap-5 lg:col-span-5">
          <SectionTitle title="How you earn" />
          <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0">
            {[
              { big: '+40', text: 'Welcome bonus just for joining. You’re already on your way.' },
              { big: '1:$1', text: 'One point for every $1 spent on Gameboy Records merch.' },
              { big: 'BONUS', text: 'Extra Club Points on new drops and live show nights.' },
              { big: 'CLAIM', text: 'Tap CLAIM on an unlocked reward and we’ll be in touch about delivery.' },
            ].map((t) => (
              <li key={t.big} className="flex flex-col gap-2 border-[3px] border-[#0B0A07] bg-[#067F3A] p-4 text-white shadow-[5px_5px_0_#0B0A07]">
                <span className="text-[1.5em] leading-none text-[#E2BA0A]" style={SEMI}>
                  {t.big}
                </span>
                <span className="text-[0.8em] leading-snug text-white/90" style={BODY}>
                  {t.text}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
