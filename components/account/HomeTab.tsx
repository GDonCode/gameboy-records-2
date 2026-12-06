// components/account/HomeTab.tsx
import { Gift } from 'lucide-react';
import { REWARDS } from '@/lib/rewards';
import { SHOP_OPEN } from '@/lib/site';
import { POINTS_PER_DOLLAR, SIGNUP_BONUS_POINTS, WELCOME_DISCOUNT_PERCENT } from '@/lib/club';
import { Panel, TabHeading } from './Panel';
import RewardsShop from './RewardsShop';
import QuestsPanel from './QuestsPanel';
import type { AccountTab, AccountUser, QuestStatus, Redemption } from './types';

const MONO = { fontFamily: "'Poppins_semibold', sans-serif" };
const BODY = { fontFamily: "'Poppins', sans-serif" };

export default function HomeTab({
  user,
  memberSince,
  quests,
  redemptions,
  onSelectTab,
}: {
  user: AccountUser;
  memberSince: string;
  quests: QuestStatus[];
  redemptions: Redemption[];
  onSelectTab: (tab: AccountTab) => void;
}) {
  const points = Math.max(0, Math.floor(user.points_balance ?? 0));
  const firstName = user.display_name.split(' ')[0] || user.display_name;
  const liveCount = REWARDS.filter((r) => r.status === 'live').length;
  const affordable = REWARDS.filter((r) => r.status === 'live' && r.cost <= points).length;
  const nextGoal = REWARDS.filter((r) => r.status === 'live' && r.cost > points).sort((a, b) => a.cost - b.cost)[0];

  const stats = [
    { label: 'Club Points', value: points.toLocaleString('en-US') },
    { label: 'Rewards you can redeem', value: `${affordable} / ${liveCount}` },
    { label: 'Next reward', value: nextGoal ? `${nextGoal.name} (${(nextGoal.cost - points).toLocaleString('en-US')} to go)` : 'All within reach' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome */}
      <Panel className="flex flex-col lg:flex-row lg:items-center gap-8">
        <div className="flex-1">
          <TabHeading
            tone="light"
            eyebrow="GAMEBOY REWARDS"
            title={`Welcome back, ${firstName}`}
            subtitle={`Member since ${memberSince}`}
          />
        </div>
        <dl className="lg:w-[300px] flex flex-col gap-4 rounded-none bg-[#F5F5F5] p-5">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center justify-between gap-4" style={BODY}>
              <dt className="text-[0.85em] text-[#0B0A07]/70">{s.label}</dt>
              <dd className="text-[#0B0A07] text-right" style={MONO}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Panel>

      {/* Welcome offer */}
      {!SHOP_OPEN && (
      <div className="flex items-center gap-3 rounded-none border border-[#067F3A] bg-[#067F3A]/10 px-4 py-3" role="status">
        <Gift className="w-5 h-5 shrink-0 text-[#05652E]" />
        <span className="text-[0.9em] text-[#0B0A07]" style={BODY}>
          {WELCOME_DISCOUNT_PERCENT}% off your first order in the first merch drop is reserved for you. It&apos;s applied at checkout, no code needed.
        </span>
      </div>
      )}

      {/* Rewards shop */}
      <Panel className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-[1.3em] text-[#0B0A07]" style={MONO}>
              Rewards
            </h2>
            <p className="text-[0.9em] text-[#0B0A07]/70" style={BODY}>
              Spend your Club Points on rewards. New ones are added as they&apos;re ready.
            </p>
          </div>
          <span className="text-[2.2em] leading-none text-[#05652E] drop-shadow-[0_0_12px_rgba(56,178,106,0.35)]" style={MONO}>
            {points.toLocaleString('en-US')} PTS
          </span>
        </div>
        <RewardsShop points={points} redemptions={redemptions} />
      </Panel>

      {/* Quests */}
      <QuestsPanel quests={quests} email={user.email} onSelectTab={onSelectTab} />
      {/* How it works */}
      <Panel className="flex flex-col gap-5">
        <h2 className="text-[1.3em] text-[#0B0A07]" style={{ fontFamily: "'Poppins_semibold', sans-serif" }}>
          How you earn points
        </h2>
        <ul className="flex flex-col gap-3 text-[#0B0A07]/80" style={BODY}>
          <li>
            <span className="text-[#05652E]">{SIGNUP_BONUS_POINTS} point welcome bonus</span> just for joining. You&apos;re already on your way.
          </li>
          <li>
            <span className="text-[#05652E]">{POINTS_PER_DOLLAR} points</span> for every $1 spent on Gameboy Records merch.
          </li>
          <li>
            <span className="text-[#05652E]">Bonus Club Points</span> on new drops and live show nights. Watch for them.
          </li>
          <li>
            <span className="text-[#05652E]">Spend them</span> on rewards above. Points you spend come off your balance.
          </li>
        </ul>
      </Panel>
    </div>
  );
}
