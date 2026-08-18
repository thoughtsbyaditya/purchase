import { User } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-customer-01',
    name: 'Piyush Yadav',
    email: 'piyush@purchase.store',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
    createdAt: '2026-01-15',
    isEnabled: true,
    addresses: [
      {
        id: 'addr-1',
        fullName: 'Piyush Yadav',
        mobile: '9876543210',
        pincode: '110001',
        locality: 'Connaught Place',
        address: 'Flat 402, Royal Purple Towers, Block B',
        city: 'New Delhi',
        state: 'Delhi',
        addressType: 'HOME',
        isDefault: true
      },
      {
        id: 'addr-2',
        fullName: 'Piyush Yadav (Office)',
        mobile: '9876543210',
        pincode: '110020',
        locality: 'Okhla Phase 3',
        address: 'Tech Innovation Hub, Level 4',
        city: 'New Delhi',
        state: 'Delhi',
        addressType: 'WORK',
        isDefault: false
      }
    ]
  },
  {
    id: 'usr-admin-01',
    name: 'Chief Administrator',
    email: 'admin@purchase.store',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    createdAt: '2025-11-01',
    isEnabled: true,
    addresses: [
      {
        id: 'addr-admin',
        fullName: 'Purchase Admin Ops HQ',
        mobile: '9999888877',
        pincode: '110037',
        locality: 'Aerocity',
        address: 'HQ Tower A, Purchase E-Commerce Park',
        city: 'New Delhi',
        state: 'Delhi',
        addressType: 'WORK',
        isDefault: true
      }
    ]
  }
];
