import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ShoppingCart } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "So Saap | Lao and Thai Street Food",
  description:
    "Fresh Lao and Thai comfort food, online ordering, catering, rewards, and family-style street food favorites.",
};

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/careers", label: "We're Hiring" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased">
        <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f15a24] text-xl font-black leading-none text-white shadow-sm">
                SO
              </span>
              <span className="leading-none">
                <span className="block text-2xl font-black tracking-tight text-[#a43c1b]">
                  SAAP
                </span>
                <span className="mt-1 block text-[10px] font-black uppercase tracking-[0.26em] text-neutral-500">
                  Lao and Thai
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-neutral-800 transition hover:text-[#f15a24]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/more"
                className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-800 transition hover:text-[#f15a24]"
              >
                More <ChevronDown size={15} />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className="hidden rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-bold shadow-sm transition hover:border-neutral-950 md:inline-flex"
              >
                Sign in
              </Link>
              <Link
                href="/menu"
                aria-label="Cart"
                className="grid h-12 w-12 place-items-center rounded-xl border border-neutral-300 bg-white shadow-sm transition hover:border-[#f15a24] hover:bg-[#f15a24] hover:text-white"
              >
                <ShoppingCart size={20} strokeWidth={2.4} />
              </Link>
            </div>
          </nav>

          <div className="flex gap-2 overflow-x-auto border-t border-neutral-200 px-5 py-3 lg:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-800"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/more"
              className="shrink-0 rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-800"
            >
              More
            </Link>
          </div>
        </header>

        {children}

        <footer className="border-t border-neutral-200 bg-neutral-950 px-5 py-12 text-white md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f15a24] text-xl font-black text-white">
                  SO
                </span>
                <div>
                  <p className="text-2xl font-black text-white">SAAP</p>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-300">
                    Street Food
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
                Home-style Lao and Thai dishes, fresh herbs, crispy bites, and
                online ordering made simple.
              </p>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-300">
                Navigation
              </p>
              <div className="mt-4 grid gap-3 text-sm text-neutral-400">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-300">
                Hours
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Sun - Thu: 10:30 AM - 11:00 PM
                <br />
                Fri: 10:30 AM - 11:45 PM
                <br />
                Sat: 10:30 AM - 12:00 AM
              </p>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-300">
                Location
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400">
                4134 University Ave
                <br />
                San Diego, CA 92105
                <br />
                (619) 539-7635
              </p>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
            <p>Copyright 2026 So Saap. All rights reserved.</p>
            <p>Built for pickup, delivery, catering, and rewards.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
