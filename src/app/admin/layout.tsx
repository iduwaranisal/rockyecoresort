import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Admin Dashboard | Rocky Life Eco Resort' },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin min-h-screen bg-[#f6f7f6] text-ink">{children}</div>;
}
