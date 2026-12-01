// lib/club.ts
// Playaz Club rules shown to visitors and applied on the server. Safe to import anywhere.

/** Welcome offer: members who sign up get this much off their first order in the first merch drop. */
export const WELCOME_DISCOUNT_PERCENT = 10;
export const WELCOME_OFFER = `${WELCOME_DISCOUNT_PERCENT}% off the first merch drop`;

/** Club Points a new member starts with. */
export const SIGNUP_BONUS_POINTS = 40;

/** Club Points earned per whole US dollar spent on a paid, completed order. */
export const POINTS_PER_DOLLAR = 10;

/** Club Points for an order total, in whole dollars, before shipping and tax. */
export function pointsForOrder(subtotal: number): number {
  return Math.max(0, Math.floor(subtotal)) * POINTS_PER_DOLLAR;
}
