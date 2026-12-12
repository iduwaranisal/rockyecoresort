'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import {
  BedDouble,
  CalendarDays,
  CalendarPlus,
  Compass,
  ExternalLink,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  X,
} from 'lucide-react';
import type { BookingDoc, ExperienceDoc, FacilityDoc, GalleryDoc, RoomDoc, SiteConfigDoc } from '@/lib/types';
import BookingsPanel from './BookingsPanel';
import ContentPanel from './ContentPanel';
import ExperiencesFacilitiesPanel from './ExperiencesFacilitiesPanel';
import OverviewPanel, { type OverviewStats } from './OverviewPanel';
import RoomsPanel from './RoomsPanel';
import SettingsPanel from './SettingsPanel';

type AdminTab = 'overview' | 'calendar' | 'rooms' | 'experiences' | 'content' | 'settings';

interface AdminDashboardProps {
  username: string;
  initialStats: OverviewStats;
  initialBookings: BookingDoc[];
  initialRooms: RoomDoc[];
  initialExperiences: ExperienceDoc[];
  initialFacilities: FacilityDoc[];
  initialGallery: GalleryDoc[];
  initialSiteConfig: SiteConfigDoc;
}

export default function AdminDashboard({
  username,
  initialStats,
  initialBookings,
  initialRooms,
  initialExperiences,
  initialFacilities,
  initialGallery,
  initialSiteConfig,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [stats, setStats] = useState<OverviewStats>(initialStats);
  const [bookings, setBookings] = useState<BookingDoc[]>(initialBookings);
  const [rooms, setRooms] = useState<RoomDoc[]>(initialRooms);
  const [experiences, setExperiences] = useState<ExperienceDoc[]>(initialExperiences);
  const [facilities, setFacilities] = useState<FacilityDoc[]>(initialFacilities);
  const [gallery, setGallery] = useState<GalleryDoc[]>(initialGallery);
  const [siteConfig, setSiteConfig] = useState<SiteConfigDoc>(initialSiteConfig);

  const [selectedBooking, setSelectedBooking] = useState<BookingDoc | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null);

  const showToast = useCallback((msg: string, type: 'ok' | 'err' = 'ok') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((curr) => (curr?.msg === msg ? null : curr));
    }, 4500);
  }, []);

  const refreshAll = useCallback(async () => {
    setRefreshing(true);
    try {
      const [ovRes, bkRes, rmRes, exRes, facRes, galRes, cfgRes] = await Promise.all([
        fetch('/api/admin/overview', { cache: 'no-store' }),
        fetch('/api/admin/bookings', { cache: 'no-store' }),
        fetch('/api/admin/rooms', { cache: 'no-store' }),
        fetch('/api/admin/experiences', { cache: 'no-store' }),
        fetch('/api/admin/facilities', { cache: 'no-store' }),
        fetch('/api/admin/gallery', { cache: 'no-store' }),
        fetch('/api/admin/site-config', { cache: 'no-store' }),
      ]);
      if (ovRes.status === 401) {
        router.push('/admin/login');
        return;
      }
      if (ovRes.ok) {
        const d = await ovRes.json();
        setStats(d.stats);
      }
      if (bkRes.ok) setBookings((await bkRes.json()).bookings);
      if (rmRes.ok) setRooms((await rmRes.json()).rooms);
      if (exRes.ok) setExperiences((await exRes.json()).experiences);
      if (facRes.ok) setFacilities((await facRes.json()).facilities);
      if (galRes.ok) setGallery((await galRes.json()).gallery);
      if (cfgRes.ok) setSiteConfig((await cfgRes.json()).config);
    } catch {
      showToast('Failed to refresh data.', 'err');
    } finally {
      setRefreshing(false);
    }
  }, [router, showToast]);

  async function handleQuickStatus(id: string, status: 'confirmed' | 'cancelled') {
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Status update failed.', 'err');
        return;
      }
      showToast(`Booking ${data.booking.bookingRef} marked ${status}.`, 'ok');
      await refreshAll();
    } catch {
      showToast('Network error.', 'err');
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'calendar', label: 'Bookings', icon: CalendarDays, badge: pendingCount || undefined },
    { id: 'rooms', label: 'Stays and rates', icon: BedDouble },
    { id: 'experiences', label: 'Experiences', icon: Compass },
    { id: 'content', label: 'Website content', icon: LayoutTemplate },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const activeTitle = navItems.find((n) => n.id === tab)?.label ?? 'Overview';

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between border-r border-ink/10 bg-white p-4">
      <div>
        <div className="flex items-center gap-3 px-2 pb-5">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
            <Image src="/brand/logo-badge.jpg" alt="" fill sizes="40px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{siteConfig.shortName}</p>
            <p className="text-xs text-ink/55">Admin</p>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="grid gap-1">
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-left text-sm font-semibold transition-colors ${
                  active ? 'bg-forest/10 text-forest' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-lantern px-2 py-0.5 text-xs font-bold text-ink">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="grid gap-1 border-t border-ink/10 pt-3">
        <p className="truncate px-3 pb-1 text-xs text-ink/55">Signed in as {username}</p>
        <Link
          href="/"
          target="_blank"
          className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-ink/70 hover:bg-ink/5"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          View website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-ink/70 hover:bg-[#fdf1ef] hover:text-[#a33a2b]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">{sidebarContent}</aside>

      {/* Mobile Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[85vw]">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close navigation"
            className="flex-1 bg-black/40"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-ink/10 bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-ink/15 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate">{activeTitle}</h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={refreshAll}
              disabled={refreshing}
              aria-label="Refresh data"
              className="grid h-10 w-10 place-items-center rounded-lg border border-ink/15 text-ink/70 hover:bg-ink/5 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setTab('calendar')}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-forest px-3.5 text-sm font-semibold text-cream hover:bg-forest-deep"
            >
              <CalendarPlus className="h-4 w-4" />
              <span className="hidden sm:inline">New booking</span>
            </button>
          </div>
        </header>

        {toast && (
          <div role="status" className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-2xl border border-forest/15 bg-forest-deep px-4 py-3 text-sm font-medium text-cream shadow-xl">
            <span className={toast.type === 'err' ? 'text-[#fca5a5]' : 'text-lantern'}>{toast.msg}</span>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss" className="text-cream/60 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          {tab === 'overview' && (
            <OverviewPanel
              stats={stats}
              bookings={bookings}
              rooms={rooms}
              onQuickStatus={handleQuickStatus}
              onOpenCalendar={() => setTab('calendar')}
              onInspectBooking={(b) => {
                setSelectedBooking(b);
                setTab('calendar');
              }}
            />
          )}

          {tab === 'calendar' && (
            <BookingsPanel
              rooms={rooms}
              bookings={bookings}
              onRefresh={refreshAll}
              onToast={showToast}
              selectedBooking={selectedBooking}
              setSelectedBooking={setSelectedBooking}
            />
          )}

          {tab === 'rooms' && (
            <RoomsPanel
              rooms={rooms}
              onRefresh={refreshAll}
              onToast={showToast}
              onManualBook={() => setTab('calendar')}
            />
          )}

          {tab === 'experiences' && (
            <ExperiencesFacilitiesPanel
              experiences={experiences}
              facilities={facilities}
              onRefresh={refreshAll}
              onToast={showToast}
            />
          )}

          {tab === 'content' && (
            <ContentPanel siteConfig={siteConfig} gallery={gallery} onRefresh={refreshAll} onToast={showToast} />
          )}

          {tab === 'settings' && <SettingsPanel siteConfig={siteConfig} onRefresh={refreshAll} onToast={showToast} />}
        </main>
      </div>
    </div>
  );
}
