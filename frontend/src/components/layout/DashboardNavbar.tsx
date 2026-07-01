"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import Link from "next/link";
import { authService } from "@/services/auth.service";

export function DashboardNavbar() {
  const handleLogout = () => {
    authService.logout();
  };

  return (
    <Navbar maxWidth="xl" className="glass border-b border-white/5 bg-transparent">
      <NavbarBrand>
        <Link href="/dashboard" className="font-extrabold text-xl tracking-tight">
          <span className="text-gradient">Ride</span>
          <span className="text-white">Ease</span>
        </Link>
      </NavbarBrand>

      <NavbarContent className="hidden sm:flex gap-6" justify="center">
        <NavbarItem>
          <Link href="/dashboard" className="text-slate-300 hover:text-white transition-colors font-medium">
            Home
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="/dashboard/vehicles" className="text-slate-300 hover:text-white transition-colors font-medium">
            Vehicles
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="/dashboard/bookings" className="text-slate-300 hover:text-white transition-colors font-medium">
            My Bookings
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify="end">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              as="button"
              className="transition-transform ring-2 ring-primary/50 hover:ring-accent/50"
              size="sm"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat" className="bg-surface">
            <DropdownItem key="profile" href="/dashboard/profile">
              My Profile
            </DropdownItem>
            <DropdownItem key="bookings" href="/dashboard/bookings">
              My Bookings
            </DropdownItem>
            <DropdownItem key="logout" color="danger" onPress={handleLogout}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </Navbar>
  );
}
