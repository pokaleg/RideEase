// src/components/layout/Navbar.tsx
"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Link,
} from "@nextui-org/react";

export default function Navigation() {
  return (
    <Navbar maxWidth="xl" className="glass border-b border-white/5 bg-transparent">
      <NavbarBrand>
        <Link href="/" className="font-extrabold text-xl tracking-tight">
          <span className="text-gradient">Ride</span>
          <span className="text-white">Ease</span>
        </Link>
      </NavbarBrand>

      <NavbarContent justify="end" className="gap-3">
        <NavbarItem>
          <Button
            as={Link}
            href="/login"
            variant="light"
            className="text-slate-300 hover:text-white font-medium">
            Login
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button
            as={Link}
            href="/signup"
            className="bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/25"
            radius="full">
            Sign Up
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
