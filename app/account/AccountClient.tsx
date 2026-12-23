// app/account/AccountClient.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { LogOut } from 'lucide-react';
import AccountTabs from '@/components/account/AccountTabs';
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

  const logOut = (className: string, tone: string) => (
    <form action={signOutAction} className={className}>
      <button type="submit" className={`inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-[0.8rem] font-semibold uppercase tracking-[0.1em] hover:underline ${tone}`}>
        <LogOut className="h-4 w-4" aria-hidden="true" />
        Log out
      </button>
    </form>
  );

  return (
    <div className="paper flex min-h-0 flex-1 flex-col px-2 pt-2 pb-2 md:px-8 md:pb-6">
      {/* The folder's top edge: Log out on the left, the section tabs on the right */}
      <div className="on-light flex shrink-0 items-end justify-between gap-4">
        {logOut('hidden md:block pb-3', 'text-ink')}
        <AccountTabs activeTab={tab} onSelectTab={selectTab} />
      </div>

      <main id="main" ref={mainRef} className="paper-ink text-paper min-h-0 flex-1 overflow-y-auto rounded-md rounded-tr-none border-2 border-ink px-4 pt-6 pb-12 md:px-10 md:pt-10 md:pb-16">
        <div className="mx-auto flex max-w-[960px] flex-col gap-6">
          {/* Phones: no room beside the tabs, so Log out sits inside the folder. */}
          {logOut('md:hidden self-end -mb-2', 'text-green-light')}
          {renderTab()}
        </div>
      </main>
    </div>
  );
}
