// components/AccountSidebar.tsx
'use client';

import {
  House,
  Truck,
  UserRound,
  Lock,
  MessageCircleMore,
  LogOut,
  type LucideIcon,
} from 'lucide-react';
import type { AccountTab } from '@/components/account/types';

interface NavItem {
  tab: AccountTab;
  label: string;
  subtitle: string;
  icon: LucideIcon;
}

interface NavGroup {
  heading: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Playaz Club',
    items: [
      { tab: 'home', label: 'Home', subtitle: 'Club Points & rewards', icon: House },
      { tab: 'orders', label: 'My orders', subtitle: 'Current & archived orders', icon: Truck },
    ],
  },
  {
    heading: 'Settings',
    items: [
      { tab: 'personal', label: 'Personal info', subtitle: 'Photo, name, email & address', icon: UserRound },
      { tab: 'security', label: 'Login & security', subtitle: 'Password & sign-in', icon: Lock },
    ],
  },
];

const SUPPORT_ITEM: NavItem = {
  tab: 'support',
  label: 'Customer support',
  subtitle: 'Get help with orders & more',
  icon: MessageCircleMore,
};

interface AccountSidebarProps {
  activeTab: AccountTab;
  onSelectTab: (tab: AccountTab) => void;
  signOutAction: () => Promise<void>;
  className?: string;
}

const ROW_BASE =
  'group flex flex-col items-center gap-1 w-full px-1 py-2 rounded-[10px] border-l-0 text-center transition-colors duration-200 cursor-pointer';
const ROW_IDLE = 'text-[#0B0A07] hover:bg-[#067F3A]/10';
const ROW_ACTIVE = 'bg-[#067F3A]/15 text-[#067F3A]';

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex items-center justify-center w-10 h-10 flex-shrink-0 rounded-none bg-white border border-[#0B0A07]/10 shadow-[0_1px_2px_rgba(11,10,7,0.08)]">
      <Icon className="w-5 h-5 text-[#067F3A]" strokeWidth={2.25} />
    </span>
  );
}

function RowText({ label, subtitle }: { label: string; subtitle: string }) {
  return (
    <span className="flex flex-col min-w-0 items-center leading-tight text-[0.85em]">
      <span style={{ fontFamily: "'Poppins_semibold', 'Poppins', sans-serif" }}>{label}</span>
      <span className="sr-only">{subtitle}</span>
    </span>
  );
}

export default function AccountSidebar({
  activeTab,
  onSelectTab,
  signOutAction,
  className = '',
}: AccountSidebarProps) {
  const renderItem = (item: NavItem) => {
    const active = item.tab === activeTab;
    return (
      <button
        key={item.tab}
        type="button"
        onClick={() => onSelectTab(item.tab)}
        aria-current={active ? 'page' : undefined}
        className={`${ROW_BASE} ${active ? ROW_ACTIVE : ROW_IDLE}`}
      >
        <IconTile icon={item.icon} />
        <RowText label={item.label} subtitle={item.subtitle} />
      </button>
    );
  };

  return (
    <aside
      aria-label="Account navigation"
      className={`flex-shrink-0 w-full md:w-[calc(46px*698/200)] lg:w-[calc(58px*698/200)] md:h-full md:overflow-hidden on-light bg-white/85 backdrop-blur-md text-[#0B0A07] px-2 pt-[calc(var(--header-h)+0.5rem)] pb-4 md:border-r md:border-white/50 md:shadow-[4px_0_24px_-8px_rgba(0,0,0,0.35)] ${className}`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <nav className="flex flex-col h-full">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading} className="flex flex-col gap-0.5 py-2 border-b border-[#0B0A07]/15">
            <h2
              className="px-1 pt-1 pb-1 text-center text-[0.65em] tracking-[0.15em] text-[#0B0A07]/70"
              style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
            >
              {group.heading.toUpperCase()}
            </h2>
            {group.items.map(renderItem)}
          </div>
        ))}

        <div className="flex flex-col gap-0.5 py-2">
          <h2
            className="px-1 pt-1 pb-1 text-center text-[0.65em] tracking-[0.15em] text-[#0B0A07]/70"
            style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
          >
            HELP
          </h2>
          {renderItem(SUPPORT_ITEM)}

          <form action={signOutAction}>
            <button type="submit" className={`${ROW_BASE} ${ROW_IDLE}`}>
              <IconTile icon={LogOut} />
              <RowText label="Log out" subtitle="Sign out of this device" />
            </button>
          </form>
        </div>
      </nav>
    </aside>
  );
}
