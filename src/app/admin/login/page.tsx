'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-forest-deep px-4 py-12 text-cream">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(242,178,74,0.14),transparent_55%)]" />

      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-cream/15 bg-[#fffdf8] p-7 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.75)] sm:p-10">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl ring-1 ring-forest/20">
            <Image src="/brand/logo-badge.jpg" alt="Rocky Life Eco Resort" fill sizes="56px" className="object-cover" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-moss">Management Portal</span>
            <h1 className="font-serif text-3xl font-semibold text-forest-deep">Admin Sign In</h1>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink/70">
          Sign in with your environment credentials to manage calendar bookings, room rates, and resort features.
        </p>

        {error && (
          <div role="alert" className="mt-5 rounded-xl border border-[#a33a2b]/30 bg-[#fdf1ef] px-4 py-3 text-sm font-medium text-[#8d2c1e]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div>
            <label htmlFor="admin-user" className="mb-1.5 block text-sm font-semibold text-forest-deep">
              Username
            </label>
            <input
              id="admin-user"
              autoComplete="username"
              required
              className="field"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="mb-1.5 block text-sm font-semibold text-forest-deep">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-pass"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                required
                className="field pr-12"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink/55 hover:text-forest-deep"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary mt-2 w-full disabled:opacity-60">
            <Lock className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Signing in…' : 'Sign in to Dashboard'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-5 text-xs text-ink/60">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-forest" aria-hidden="true" />
            Protected by HTTP-only session
          </span>
          <Link href="/" className="inline-flex items-center gap-1 font-semibold text-forest hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
