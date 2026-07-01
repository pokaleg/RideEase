"use client";

import { Link } from "@nextui-org/react";

export function Footer() {
  return (
    <footer className="w-full py-8 mt-auto border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-5">
          <div className="text-xl font-extrabold tracking-tight">
            <span className="text-gradient">Ride</span>
            <span className="text-white">Ease</span>
          </div>

          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-slate-500 hover:text-accent transition-colors text-sm">
              Home
            </Link>
            <Link href="/dashboard/vehicles" className="text-slate-500 hover:text-accent transition-colors text-sm">
              Vehicles
            </Link>
            <Link href="/dashboard/bookings" className="text-slate-500 hover:text-accent transition-colors text-sm">
              My Bookings
            </Link>
          </div>

          <p className="text-xs text-slate-600">
            © 2025 RideEase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
