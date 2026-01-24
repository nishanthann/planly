"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Calendar } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Plan<span className="text-blue-600">ly</span>
              </span>
            </Link>

            {/* Desktop Navigation Menu */}
            <div className="ml-8 hidden md:flex items-center space-x-1">
              <NavigationMenu>
                <NavigationMenuList>
                  {/* Features Dropdown */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600">
                      Features
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-100 p-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900">
                              Core Features
                            </h3>
                            <NavItem
                              title="Smart Scheduling"
                              description="AI-powered meeting coordination"
                              icon="⚡"
                            />
                            <NavItem
                              title="Calendar Sync"
                              description="Google, Outlook, Apple Calendar"
                              icon="📅"
                            />
                            <NavItem
                              title="Video Conferencing"
                              description="Zoom, Google Meet, Teams"
                              icon="🎥"
                            />
                          </div>
                          <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900">
                              Advanced
                            </h3>
                            <NavItem
                              title="Team Scheduling"
                              description="Find availability for groups"
                              icon="👥"
                            />
                            <NavItem
                              title="Workflow Automation"
                              description="Custom reminders and follow-ups"
                              icon="🤖"
                            />
                            <NavItem
                              title="Analytics"
                              description="Track meeting metrics"
                              icon="📊"
                            />
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Solutions Dropdown */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600">
                      Solutions
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-75 p-4">
                        <div className="space-y-4">
                          <h3 className="font-semibold text-gray-900">
                            By Use Case
                          </h3>
                          <div className="space-y-3">
                            <NavItem
                              title="Sales Teams"
                              description="Streamline client meetings"
                            />
                            <NavItem
                              title="Recruiting"
                              description="Schedule interviews faster"
                            />
                            <NavItem
                              title="Consultants"
                              description="Manage client appointments"
                            />
                            <NavItem
                              title="Education"
                              description="Office hours and student meetings"
                            />
                          </div>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Resources */}
                  <NavigationMenuItem>
                    <Link href="/resources" legacyBehavior passHref>
                      <NavigationMenuLink className="px-3 py-2 text-gray-700 hover:text-blue-600">
                        Resources
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  {/* Pricing */}
                  <NavigationMenuItem>
                    <Link href="/pricing" legacyBehavior passHref>
                      <NavigationMenuLink className="px-3 py-2 text-gray-700 hover:text-blue-600">
                        Pricing
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/login" className="text-gray-700 hover:text-blue-600">
                Log in
              </Link>
            </Button>
            <Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Link href="/register">Get Started Free</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-75 sm:w-100">
              <div className="mt-8 flex flex-col space-y-6">
                <div>
                  <h3 className="mb-4 font-semibold text-gray-900">Features</h3>
                  <div className="space-y-3">
                    <MobileNavItem title="Smart Scheduling" />
                    <MobileNavItem title="Calendar Sync" />
                    <MobileNavItem title="Video Conferencing" />
                    <MobileNavItem title="Team Scheduling" />
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 font-semibold text-gray-900">
                    Solutions
                  </h3>
                  <div className="space-y-3">
                    <MobileNavItem title="Sales Teams" />
                    <MobileNavItem title="Recruiting" />
                    <MobileNavItem title="Consultants" />
                  </div>
                </div>

                <div className="space-y-3">
                  <MobileNavItem title="Resources" />
                  <MobileNavItem title="Pricing" />
                  <MobileNavItem title="Blog" />
                </div>

                <div className="pt-6 space-y-4">
                  <SignInButton>
                    <Button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 cursor-pointer hover:scale-150 duration-500 rounded-2xl shadow-2xl">
                      Login
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button
                      className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 cursor-pointer hover:scale-150 duration-500 rounded-2xl shadow-2xl"
                      variant={"outline"}
                    >
                      Get Started Free
                    </Button>
                  </SignUpButton>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

// Sub-components
interface NavItemProps {
  title: string;
  description?: string;
  icon?: string;
}

function NavItem({ title, description, icon }: NavItemProps) {
  return (
    <div className="group relative flex cursor-pointer items-start space-x-3 rounded-lg p-3 hover:bg-gray-50 transition-colors">
      {icon && <span className="text-xl">{icon}</span>}
      <div className="space-y-1">
        <p className="font-medium text-gray-900 group-hover:text-blue-600">
          {title}
        </p>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
    </div>
  );
}

function MobileNavItem({ title }: { title: string }) {
  return (
    <Link
      href="#"
      className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
      onClick={(e) => {
        e.preventDefault();
        // Add your navigation logic here
      }}
    >
      {title}
    </Link>
  );
}
