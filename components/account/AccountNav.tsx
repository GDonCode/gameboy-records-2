// components/account/AccountNav.tsx
// Section switcher: a row of chunky buttons that scrolls sideways on small screens.
'use client';

import { House, Truck, UserRound, Lock, MessageCircleMore, LogOut, type LucideIcon } from 'lucide-react';
import type { AccountTab } from './types';

const ITEMS: { tab: AccountTab; label: string; icon: LucideIcon }[] = [
  { tab: 'home', label: 'Home', icon: House },
  { tab: 'orders', label: 'Orders', icon: Truck },
  { tab: 'personal', label: 'Profile', icon: UserRound },
  { tab: 'security', label: 'Security', icon: Lock },
  { tab: 'support', label: 'Help', icon: MessageCircleMore },
];

const BTN =
  'inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 border-[3px] border-[#0B0A07] px-4 text-[0.8em] uppercase tracking-[0.1em] transition-[transform,box-shadow,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none';

export default function AccountNav({
  activeTab,
  onSelectTab,
  signOutAction,
}: {
  activeTab: AccountTab;
  onSelectTab: (tab: AccountTab) => void;
  signOutAction: () => Promise<void>;
}) {
  return (
    <nav aria-label="Account sections" className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
      <ul className="m-0 flex min-w-max list-none items-center gap-3 p-0 pr-1 pt-1">
        {ITEMS.map(({ tab, label, icon: Icon }) => {
          const active = tab === activeTab;
          return (
            <li key={tab}>
              <button
                type="button"
                onClick={() => onSelectTab(tab)}
                aria-current={active ? 'page' : undefined}
                className={`${BTN} ${
                  active
                    ? 'translate-x-[2px] translate-y-[2px] bg-[#E2BA0A] text-[#0B0A07] shadow-[2px_2px_0_#0B0A07]'
                    : 'bg-[#F3F1E6] text-[#0B0A07] shadow-[4px_4px_0_#0B0A07] hover:bg-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#0B0A07]'
                }`}
                style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
              >
                <Icon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                {label}
              </button>
            </li>
          );
        })}
        <li className="ml-auto pl-2">
          <form action={signOutAction}>
            <button
              type="submit"
              className={`${BTN} bg-[#0B0A07] text-white shadow-[4px_4px_0_#E2BA0A] hover:bg-[#1F1C17] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#E2BA0A]`}
              style={{ fontFamily: "'Poppins_semibold', sans-serif" }}
            >
              <LogOut className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              Log out
            </button>
          </form>
        </li>
      </ul>
    </nav>
  );
}
