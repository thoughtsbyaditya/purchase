import { Coupon } from '../types';

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'PURCHASE10',
    discountPercent: 10,
    maxDiscount: 1000,
    minSpend: 499,
    description: 'Get 10% instant discount up to ₹1,000 on orders above ₹499'
  },
  {
    code: 'PURCHASE500',
    discountPercent: 20,
    maxDiscount: 500,
    minSpend: 1499,
    description: 'Flat 20% OFF up to ₹500 on Purple Festive Shopping'
  },
  {
    code: 'FREESHIP',
    discountPercent: 100,
    maxDiscount: 99,
    minSpend: 299,
    description: '100% OFF on Delivery fee on orders above ₹299'
  },
  {
    code: 'COLLEGEESSENTIAL',
    discountPercent: 15,
    maxDiscount: 750,
    minSpend: 999,
    description: 'Special 15% student discount on stationeries, books & essentials'
  }
];
