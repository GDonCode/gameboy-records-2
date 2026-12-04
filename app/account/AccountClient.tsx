// app/account/AccountClient.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import AccountNav from '@/components/account/AccountNav';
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
    <main
      id="main"
      ref={mainRef}
      className="relative z-[1] min-h-0 flex-1 overflow-y-auto px-5 pt-[calc(var(--header-h)+1.25rem)] pb-16 md:px-10"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-[1100px] flex-col gap-8">
        <AccountNav activeTab={tab} onSelectTab={selectTab} signOutAction={signOutAction} />
        <div key={tab} className="min-w-0 motion-safe:animate-[gbr-fade_220ms_ease-out]">
          {renderTab()}
        </div>
      </div>
    </main>
  );
}
