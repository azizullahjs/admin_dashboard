export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
  phone?: string;
  website?: string;
  bio?: string;
}

export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
}

export interface StatCard {
  id: string;
  title: string;
  value: string;
  change: number;
  type: 'increase' | 'decrease' | 'neutral';
  timeframe: string;
}

export type Theme = 'light' | 'dark';

export interface NotificationSettings {
  emailAlerts: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
  weeklyDigest: boolean;
}
