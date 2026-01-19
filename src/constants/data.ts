export interface packageTrackingListProps {
  id?: string;
  date?: string;
  trackingTime?: string;
  trackingLocation?: string;
  destinationTime?: string;
  destinationLocation?: string;
  status?: string;
  price?: string;
}

export interface transactionListProps {
  name?: string;
  accountNumber?: string;
  bankName?: string;
  index?: number;
}

export const packageTrackingList: packageTrackingListProps[] = [
  {
    id: 'NGR-1108220008',
    date: 'Jun 16, 2:00pm',
    trackingTime: '2:00',
    trackingLocation: 'Sharon Str, Ketu.',
    destinationTime: '4:00',
    destinationLocation: '12,Thomas Str, Palmgrove.',
    status: 'accepted',
    price: 'N 4,000',
  },
  {
    id: 'NGR-1108220007',
    date: 'Jun 16, 2:00pm',
    trackingTime: '2:00',
    trackingLocation: 'Sharon Str, Ketu.',
    destinationTime: '4:00',
    destinationLocation: '12,Thomas Str, Palmgrove.',
    status: 'accepted',
    price: 'N 4,000',
  },
  {
    id: 'NGR-1108220002',
    date: 'Jun 16, 2:00pm',
    trackingTime: '2:00',
    trackingLocation: 'Sharon Str, Ketu.',
    destinationTime: '4:00',
    destinationLocation: '12,Thomas Str, Palmgrove.',
    status: 'accepted',
    price: 'N 4,000',
  },
  {
    id: 'NGR-1108220001',
    date: 'Jun 16, 2:00pm',
    trackingTime: '2:00',
    trackingLocation: 'Sharon Str, Ketu.',
    destinationTime: '4:00',
    destinationLocation: '12,Thomas Str, Palmgrove.',
    status: 'accepted',
    price: 'N 4,000',
  },
];

export const transactionList = [
  {
    name: 'Kelechi Nnadi',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 1,
  },
  {
    name: 'Babafadedemi Tosin',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 2,
  },
  {
    name: 'Kelechi Nnadi',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 3,
  },
  {
    name: 'Babafadedemi Tosin',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 4,
  },
  {
    name: 'Kelechi Nnadi',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 5,
  },
  {
    name: 'Babafadedemi Tosin',
    accountNumber: '01234578908',
    bankName: 'Guaranty Trust Bank',
    index: 6,
  },
];
