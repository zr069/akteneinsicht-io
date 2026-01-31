"use client";

import Link from "next/link";
import { Scale } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-white/30">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition">
            <Scale className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="text-lg font-bold tracking-wide text-foreground">
              akteneinsicht.io
            </div>
            <div className="text-xs text-foreground/50">
              DR. SARAFI Rechtsanwaltsgesellschaft mbH
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link
            href="/antrag"
            className="shimmer-btn bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-sm"
          >
            Jetzt beauftragen
          </Link>
        </nav>
      </div>
    </header>
  );
}
