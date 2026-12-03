import type { Bi } from '../../i18n';

export const PAPER: Bi = { en: 'Paper', bn: 'কাগজ' };
const INK: Bi = { en: 'Ink', bn: 'কালি' };
const SALES: Bi = { en: 'Sales', bn: 'বিক্রয়' };
const HR: Bi = { en: 'HR', bn: 'এইচআর' };
export const ROWS: { item: Bi; team: Bi; cost: number }[] = [
  { item: PAPER, team: SALES, cost: 500 },
  { item: INK, team: HR, cost: 900 },
  { item: PAPER, team: HR, cost: 300 },
  { item: { en: 'Chairs', bn: 'চেয়ার' }, team: SALES, cost: 2000 },
  { item: PAPER, team: HR, cost: 200 },
  { item: INK, team: SALES, cost: 600 },
];
export const HEADS: Bi[] = [
  { en: 'Item', bn: 'পণ্য' },
  { en: 'Team', bn: 'দল' },
  { en: 'Cost', bn: 'খরচ' },
];
