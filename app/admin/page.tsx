import AdminClient from '@/components/admin/AdminClient';

export const metadata = {
  title: 'Admin Panel - Tri-State Roofing',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminClient />;
}
