import Image from 'next/image';

export default function SiteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[100svh] flex-col items-center justify-center bg-forest-deep px-6 text-cream"
    >
      <div className="relative h-20 w-20 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-lantern/45 sm:h-24 sm:w-24">
        <Image
          src="/brand/logo-badge.jpg"
          alt="Rocky Life Eco Resort"
          fill
          sizes="96px"
          className="object-cover"
          priority
        />
      </div>

      <div className="mt-6 flex flex-col items-center text-center leading-none">
        <span className="font-serif text-2xl font-bold uppercase tracking-[0.2em] text-white sm:text-3xl">
          Rocky Life
        </span>
        <span className="mt-2 text-[0.65rem] font-bold uppercase tracking-[0.44em] text-lantern">
          Eco Resort
        </span>
      </div>

      <div className="mt-7 h-5 w-5 animate-spin rounded-full border-2 border-cream/20 border-t-lantern" />
    </div>
  );
}
