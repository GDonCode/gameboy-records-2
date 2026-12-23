// components/account/AccountTabs.tsx
// The Account sections as folder tabs, standing on the top edge of the folder that holds the open section.
// They sit to the right, under the header's nav links; on phones they share the full width.
'use client';

import type { AccountTab } from '@/components/account/types';

/** Shape and lettering shared with the Log out tab. */
export const TAB_BASE =
  'w-full cursor-pointer border-0 px-0.5 text-[0.6rem] font-semibold uppercase whitespace-nowrap transition-[height,background-color] duration-200 md:min-w-[128px] md:px-6 md:text-[0.85rem] md:tracking-[0.14em]';

const TABS: { tab: AccountTab; label: string }[] = [
  { tab: 'home', label: 'Rewards' },
  { tab: 'orders', label: 'Orders' },
  { tab: 'personal', label: 'User' },
  { tab: 'security', label: 'Security' },
  { tab: 'support', label: 'Help' },
];

export default function AccountTabs({ activeTab, onSelectTab }: { activeTab: AccountTab; onSelectTab: (tab: AccountTab) => void }) {
  return (
    <nav aria-label="Account sections" className="min-w-0 flex-[5] md:flex-none">
      <ul className="m-0 flex list-none items-end gap-[3px] p-0">
        {TABS.map(({ tab, label }) => {
          const active = tab === activeTab;
          return (
            <li key={tab} className="flex-1 md:flex-none">
              <button
                type="button"
                onClick={() => onSelectTab(tab)}
                aria-current={active ? 'page' : undefined}
                className={`block ${TAB_BASE} ${active ? 'paper h-12 text-green-deep' : 'paper h-10 border-b-[3px] border-solid border-ink text-ink hover:h-11'}`}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
