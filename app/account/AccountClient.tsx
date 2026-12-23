// app/account/AccountClient.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { LogOut } from 'lucide-react';
import AccountTabs, { TAB_BASE } from '@/components/account/AccountTabs';
import HomeTab from '@/components/account/HomeTab';
import OrdersTab from '@/components/account/OrdersTab';
import SecurityTab from '@/components/account/SecurityTab';
import SupportTab from '@/components/account/SupportTab';
import PersonalInfoTab from '@/components/account/PersonalInfoTab';
import {
  isAccountTab,
  type AccountTab,
  type AccountUser,
  type Address,
  type SecurityInfo,
  type SupportRequest,
  type Order,
  type QuestStatus,
  type RewardClaim,
} from '@/components/account/types';

interface AccountClientProps {
  user: AccountUser;
  orders: Order[];
  addresses: Address[];
  security: SecurityInfo;
  supportRequests: SupportRequest[];
  quests: QuestStatus[];
  claims: RewardClaim[];
  initialTab: AccountTab | null;
  signOutAction: () => Promise<void>;
}

export default function AccountClient({ user, orders, addresses, security, supportRequests, quests, claims, initialTab, signOutAction }: AccountClientProps) {
  const [tab, setTab] = useState<AccountTab>(initialTab ?? 'home');
  const mainRef = useRef<HTMLElement>(null);

  const memberSince = new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Keep the tab in sync with the browser back/forward buttons.
  useEffect(() => {
    function handlePopState() {
      const param = new URLSearchParams(window.location.search).get('tab');
      setTab(isAccountTab(param) ? param : 'home');
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function selectTab(next: AccountTab) {
    setTab(next);
    window.history.pushState(null, '', `${window.location.pathname}?tab=${next}`);
    mainRef.current?.scrollTo({ top: 0 });
  }

  function renderTab() {
    switch (tab) {
      case 'home':
        return <HomeTab user={user} memberSince={memberSince} quests={quests} claims={claims} onSelectTab={selectTab} />;
      case 'personal':
        return <PersonalInfoTab user={user} memberSince={memberSince} addresses={addresses} />;
      case 'orders':
        return <OrdersTab orders={orders} />;
      case 'security':
        return <SecurityTab email={user.email} security={security} />;
      case 'support':
        return <SupportTab email={user.email} initialRequests={supportRequests} onSelectTab={selectTab} />;
    }
  }

  return (
    <div className="account-folder paper-ink flex min-h-0 flex-1 flex-col px-2 pt-2 pb-2 md:px-8 md:pb-6">
      {/* The folder's top edge: the Log out tab on the left, the section tabs on the right */}
      <div className="flex shrink-0 items-end gap-[2px] md:justify-between md:gap-4">
        <form action={signOutAction} className="flex-1 md:flex-none">
          <button type="submit" className={`${TAB_BASE} flex h-10 items-center justify-center gap-1 bg-[#A3322A] text-white hover:bg-[#8A2720] md:gap-2`}>
            <LogOut className="h-3 w-3 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            Log out
          </button>
        </form>
        <AccountTabs activeTab={tab} onSelectTab={selectTab} />
      </div>

      <main id="main" ref={mainRef} className="on-light paper text-ink min-h-0 flex-1 overflow-y-auto px-4 pt-6 pb-12 md:px-10 md:pt-10 md:pb-16">
        <div className="mx-auto flex max-w-[960px] flex-col gap-6">{renderTab()}</div>
      </main>
    </div>
  );
}
