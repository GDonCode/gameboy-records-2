// components/account/OrdersTab.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Archive, Package } from 'lucide-react';
import { Card, TabHeading } from './Panel';
import { isArchivedOrder, type Order, type OrderStatus } from './types';

const MONO = { fontFamily: "'Poppins_semibold', sans-serif" };
const BODY = { fontFamily: "'Poppins', sans-serif" };

type OrderView = 'current' | 'archived';

const STATUS_LABEL: Record<OrderStatus, string> = {
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

const STATUS_CLASS: Record<OrderStatus, string> = {
  processing: 'bg-[#E2BA0A] text-[#0B0A07]',
  shipped: 'bg-[#067F3A] text-white',
  delivered: 'bg-white text-[#0B0A07]',
  cancelled: 'bg-[#A3322A] text-white',
  returned: 'bg-white text-[#0B0A07]',
};

function OrderCard({ order }: { order: Order }) {
  const placed = new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const itemCount = order.items.reduce((n, i) => n + i.quantity, 0);

  return (
    <Card tone="paper" className="overflow-hidden" >
      <article style={BODY}>
        <header className="flex flex-wrap items-center justify-between gap-3 bg-[#0B0A07] px-5 py-4 text-white">
          <div className="flex flex-col">
            <span className="text-[1.05em] tracking-[0.05em] text-[#E2BA0A]" style={MONO}>ORDER #{order.number}</span>
            <span className="text-[0.8em] text-white/75">
              Placed {placed} · {itemCount} {itemCount === 1 ? 'item' : 'items'} · ${order.total.toFixed(2)}
            </span>
          </div>
          <span className={`-rotate-2 border-2 border-white px-3 py-1 text-[0.7em] leading-none tracking-[0.18em] uppercase ${STATUS_CLASS[order.status]}`} style={MONO}>
            {STATUS_LABEL[order.status]}
          </span>
        </header>

        <ul className="m-0 flex list-none flex-col divide-y-[3px] divide-[#0B0A07] p-0">
          {order.items.map((item) => (
            <li key={`${item.product_id}-${item.size}`} className="flex items-center gap-4 px-5 py-4">
              <Link href={`/shop/${item.slug}`} className="relative h-16 w-16 flex-shrink-0 overflow-hidden border-[3px] border-[#0B0A07] bg-white">
                {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/shop/${item.slug}`} className="truncate text-[#0B0A07] hover:underline" style={MONO}>{item.name}</Link>
                <span className="text-[0.8em] text-[#0B0A07]/75">Size {item.size} · Qty {item.quantity}</span>
              </div>
              <span className="text-[1em] text-[#0B0A07]" style={MONO}>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        {order.tracking_url && order.status === 'shipped' && (
          <footer className="border-t-[3px] border-[#0B0A07] bg-[#E2BA0A] px-5 py-3">
            <a href={order.tracking_url} target="_blank" rel="noopener noreferrer" className="text-[0.85em] tracking-[0.1em] text-[#0B0A07] underline-offset-4 hover:underline" style={MONO}>
              TRACK PACKAGE →
            </a>
          </footer>
        )}
      </article>
    </Card>
  );
}

export default function OrdersTab({ orders }: { orders: Order[] }) {
  const [view, setView] = useState<OrderView>('current');

  const current = orders.filter((o) => !isArchivedOrder(o.status));
  const archived = orders.filter((o) => isArchivedOrder(o.status));
  const shown = view === 'current' ? current : archived;

  const views: { value: OrderView; label: string; count: number }[] = [
    { value: 'current', label: 'Current', count: current.length },
    { value: 'archived', label: 'Archived', count: archived.length },
  ];

  return (
    <div className="flex flex-col gap-8">
      <TabHeading eyebrow="YOUR LOOT" title="My orders" subtitle="Track, manage and return your orders." />

      <div role="tablist" aria-label="Order status" className="flex self-start border-[3px] border-[#0B0A07] bg-[#0B0A07] shadow-[5px_5px_0_#0B0A07]">
        {views.map((v) => {
          const active = v.value === view;
          return (
            <button
              key={v.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setView(v.value)}
              className={`flex h-11 cursor-pointer items-center gap-2 px-5 text-[0.85em] tracking-[0.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active ? 'bg-[#E2BA0A] text-[#0B0A07]' : 'bg-[#F3F1E6] text-[#0B0A07] hover:bg-white'
              }`}
              style={MONO}
            >
              {v.label}
              <span className="min-w-6 bg-[#0B0A07] px-1.5 py-0.5 text-center text-[0.8em] leading-none text-white tabular-nums">{v.count}</span>
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <Card tone="paper" className="flex flex-col items-center gap-5 px-6 py-14 text-center">
          <span className="flex h-20 w-20 items-center justify-center border-[3px] border-[#0B0A07] bg-[#E2BA0A]">
            {view === 'current' ? (
              <Package className="h-9 w-9 text-[#0B0A07]" strokeWidth={2.25} aria-hidden="true" />
            ) : (
              <Archive className="h-9 w-9 text-[#0B0A07]" strokeWidth={2.25} aria-hidden="true" />
            )}
          </span>
          <p className="m-0 max-w-[360px] text-[1em] text-[#0B0A07]" style={BODY}>
            {view === 'current'
              ? 'No orders on the way right now.'
              : 'Delivered, cancelled and returned orders will be kept here.'}
          </p>
          {view === 'current' && (
            <Link
              href="/shop"
              className="border-[3px] border-[#0B0A07] bg-[#067F3A] px-5 py-3 text-[0.85em] tracking-[0.12em] text-white shadow-[4px_4px_0_#0B0A07] transition-transform hover:bg-[#05652E] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#0B0A07]"
              style={MONO}
            >
              BROWSE THE SHOP
            </Link>
          )}
        </Card>
      ) : (
        <div className="flex flex-col gap-6">
          {shown.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
