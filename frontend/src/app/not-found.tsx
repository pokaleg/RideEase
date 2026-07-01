"use client";

import Link from "next/link";
import { Button } from "@nextui-org/react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="text-center relative z-10">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">404 Error</p>
        <h1 className="text-8xl font-extrabold text-white mb-4">
          <span className="text-gradient">404</span>
        </h1>
        <h2 className="text-2xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-slate-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/">
            <Button
              className="bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/25"
              radius="full"
              size="lg">
              Back to Home
            </Button>
          </Link>
          <Link href="/login">
            <Button
              variant="bordered"
              className="border-white/20 text-slate-300 hover:border-white/40"
              radius="full"
              size="lg">
              Login
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
