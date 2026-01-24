// components/DashboardNavbar.tsx
"use client";

import { SignedIn, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Calendar, Menu, X, Bell, Search, Settings, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { route: "/events", label: "My Events", icon: Calendar },
  { route: "/schedule", label: "My Schedule", icon: Calendar },
  { route: "/book", label: "Public Profile", icon: Settings },
];

export default function DashboardNavbar() {
  const pathname = usePathname();
  const { user } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="sticky top-0 z-50 hidden h-16 border-b bg-white/95 backdrop-blur-md md:block">
        <div className="container mx-auto flex h-full items-center justify-between px-4">
          {/* Left: Logo & Navigation */}
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Plan<span className="text-blue-600">ly</span>
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.route ||
                  pathname?.startsWith(`${link.route}/`);

                return (
                  <Link key={link.route} href={link.route}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "h-10 gap-2 rounded-lg px-4",
                        isActive && "bg-blue-50 text-blue-700 hover:bg-blue-100"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Search, Notifications, User */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search meetings, events..."
                className="h-10 w-64 rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Create New Button */}
            <Button className="gap-2 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="h-4 w-4" />
              New Event
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-full"
            >
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                3
              </span>
            </Button>

            {/* User Profile */}
            <SignedIn>
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.firstName || user?.username || "User"}
                  </p>
                  <p className="text-xs text-gray-500">Free Plan</p>
                </div>
                <UserButton
                  appearance={{
                    elements: {
                      userButtonAvatarBox: "h-10 w-10 border-2 border-blue-100",
                      userButtonTrigger: "focus:shadow-none",
                    },
                  }}
                  afterSignOutUrl="/"
                />
              </div>
            </SignedIn>
          </div>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        {/* Left: Logo & Menu Button */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
              <Calendar className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Plan<span className="text-blue-600">ly</span>
            </span>
          </Link>
        </div>

        {/* Right: User & Notifications */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
              3
            </span>
          </Button>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: "h-8 w-8",
                },
              }}
            />
          </SignedIn>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-16 z-50 border-b bg-white shadow-xl">
            <div className="px-4 py-3">
              {/* User Info */}
              <SignedIn>
                <div className="mb-4 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <UserButton
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "h-12 w-12",
                      },
                    }}
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {user?.firstName || user?.username || "User"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {user?.primaryEmailAddress?.emailAddress}
                    </p>
                    <p className="text-xs text-gray-500">Free Plan • Upgrade</p>
                  </div>
                </div>
              </SignedIn>

              {/* Navigation Links */}
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive =
                    pathname === link.route ||
                    pathname?.startsWith(`${link.route}/`);

                  return (
                    <Link
                      key={link.route}
                      href={link.route}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start gap-3 rounded-lg px-4",
                          isActive && "bg-blue-50 text-blue-700"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                        {isActive && (
                          <div className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                        )}
                      </Button>
                    </Link>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="mt-4 space-y-2 border-t pt-4">
                <Button className="w-full gap-2 bg-linear-to-r from-blue-600 to-purple-600">
                  <Plus className="h-4 w-4" />
                  Create New Event
                </Button>
                <Link href="/settings">
                  <Button variant="outline" className="w-full gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                  </Button>
                </Link>
                <Link href="/help">
                  <Button variant="ghost" className="w-full">
                    Help & Support
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
