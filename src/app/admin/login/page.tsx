'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';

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
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="card-surface w-full max-w-sm p-7 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-16 w-16 overflow-hidden rounded-xl">
            <Image src="/brand/logo-badge.jpg" alt="Rocky Life Eco Resort" fill sizes="64px" className="object-cover" />
          </div>
          <h1 className="mt-4">Staff sign in</h1>
          <p className="mt-1 text-sm text-ink/60">Manage bookings, rates and website content.</p>
        </div>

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
              placeholder="Username"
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
                placeholder="Password"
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
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

      </div>

      <Link href="/" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/60 hover:text-forest">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to website
      </Link>
    </div>
  );
}
