-- 20261206_reward_redemptions.sql
-- Spendable Club Points. users.points_balance stays the lifetime total EARNED; what a member can spend is
-- points_balance minus the cost of everything they've redeemed here. The old reward_claims table is left alone.

create table if not exists public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  reward_id text not null,
  reward_name text not null,
  cost integer not null check (cost > 0),
  status text not null default 'pending' check (status in ('pending', 'fulfilled')),
  code text,                         -- coupon code issued for discount rewards
  created_at timestamptz not null default now(),
  fulfilled_at timestamptz
);

create index if not exists reward_redemptions_user_idx on public.reward_redemptions (user_id, created_at desc);

-- Only the server (service role) reads and writes redemptions.
alter table public.reward_redemptions enable row level security;

-- Atomically checks the spendable balance and records the redemption. The user row is locked so two
-- simultaneous requests can't both spend the same points. The cost comes from the server's catalogue.
create or replace function public.redeem_reward(
  p_user_id uuid,
  p_reward_id text,
  p_reward_name text,
  p_cost integer,
  p_limit_per_user integer default null
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_earned integer;
  v_spent integer;
  v_count integer;
  v_id uuid;
begin
  if p_cost is null or p_cost <= 0 then
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;

  select coalesce(points_balance, 0) into v_earned from public.users where id = p_user_id for update;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'no_user');
  end if;

  select coalesce(sum(cost), 0), count(*) filter (where reward_id = p_reward_id)
    into v_spent, v_count
    from public.reward_redemptions where user_id = p_user_id;

  if p_limit_per_user is not null and v_count >= p_limit_per_user then
    return jsonb_build_object('ok', false, 'error', 'limit');
  end if;
  if v_earned - v_spent < p_cost then
    return jsonb_build_object('ok', false, 'error', 'insufficient');
  end if;

  insert into public.reward_redemptions (user_id, reward_id, reward_name, cost)
    values (p_user_id, p_reward_id, p_reward_name, p_cost)
    returning id into v_id;

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

revoke all on function public.redeem_reward(uuid, text, text, integer, integer) from public, anon, authenticated;
grant execute on function public.redeem_reward(uuid, text, text, integer, integer) to service_role;
