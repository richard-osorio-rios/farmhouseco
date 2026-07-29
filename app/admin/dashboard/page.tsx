// Migrado desde farmhouseco/admin/dashboard.html. noindex/nofollow como en
// el original (panel interno).

import type { Metadata } from 'next';
import DashboardClient from './DashboardClient';

export const metadata: Metadata = {
  title: 'Reservas | Panel FarmHouseCo',
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <DashboardClient />;
}
