"use client";

import Link from "next/link";

// Marks this file as a Client Component

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header/Navigation */}
      {/* <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                <span className="text-xl font-bold text-white">P</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                Plan<span className="text-blue-600">ly</span>
              </span>
            </div>

            
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="font-medium text-gray-600 hover:text-blue-600 transition"
              >
                Features
              </Link>
              <Link
                href="#pricing"
                className="font-medium text-gray-600 hover:text-blue-600 transition"
              >
                Pricing
              </Link>
              <Link
                href="#integrations"
                className="font-medium text-gray-600 hover:text-blue-600 transition"
              >
                Integrations
              </Link>
              <Link
                href="#resources"
                className="font-medium text-gray-600 hover:text-blue-600 transition"
              >
                Resources
              </Link>
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="font-medium text-gray-600 hover:text-blue-600 transition"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 transition hover:shadow-lg"
                >
                  Get Started Free
                </Link>
              </div>
            </nav>

            
            <button className="md:hidden text-gray-700 text-2xl">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </header> */}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-blue-50 to-purple-50 pt-24 pb-20 -mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Hero Content */}
            <div className="lg:w-2/3 mb-12 lg:mb-0">
              <div className="mb-6 inline-block rounded-full bg-blue-100 px-4 py-2">
                <div className="flex items-center space-x-3">
                  <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                    <span className="text-4xl font-bold text-white">P</span>
                  </div>
                  <span className="text-6xl font-bold text-gray-900">
                    Plan<span className="text-blue-600">ly</span>
                  </span>
                </div>
              </div>
              <h1 className="mb-6 text-6xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
                Schedule meetings
                <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  without the back-and-forth
                </span>
              </h1>
              <p className="mb-10 max-w-xl text-lg font-bold text-gray-600">
                Planly is your AI-powered scheduling assistant that eliminates
                the hassle of coordinating meetings. Focus on what matters while
                we handle the calendar chaos.
              </p>

              <div className="mb-12 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#"
                  className="rounded-xl bg-blue-600 px-8 py-4 text-center text-lg font-semibold text-white hover:bg-blue-700 hover:shadow-lg transition"
                >
                  Start Scheduling Free
                </Link>
                <Link
                  href="#"
                  className="rounded-xl border-2 border-blue-600 bg-white px-8 py-4 text-center text-lg font-semibold text-blue-600 hover:bg-blue-50 transition"
                >
                  <i className="fas fa-play mr-2"></i>
                  Watch Demo
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center space-x-8">
                <div>
                  <p className="text-3xl font-bold text-blue-600">50K+</p>
                  <p className="text-gray-500">Happy Users</p>
                </div>
                <div className="h-12 w-px bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-purple-600">2M+</p>
                  <p className="text-gray-500">Meetings Scheduled</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:w-1/3 relative">
              <div className="dashboard-3d rounded-2xl border bg-white p-6 shadow-strong">
                {/* Dashboard Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Calendar Dashboard
                    </h3>
                    <p className="text-sm text-gray-500">
                      Manage your meetings in one place
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                      Today
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                      Week
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                      Month
                    </span>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => (
                      <div
                        key={day}
                        className="text-center text-sm font-medium text-gray-500"
                      >
                        {day}
                      </div>
                    )
                  )}
                  {Array.from({ length: 31 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex h-10 items-center justify-center rounded-lg text-sm ${
                        i === 14
                          ? "bg-blue-600 font-semibold text-white"
                          : i >= 12 && i <= 16
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-50 text-gray-700"
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>

                {/* Meeting List */}
                <div className="mt-6 border-t pt-6">
                  <h4 className="mb-4 font-semibold text-gray-900">
                    {"Today's Meetings"}
                  </h4>
                  <div className="space-y-3">
                    {[
                      {
                        time: "10:00 AM",
                        title: "Product Review",
                        color: "bg-green-100",
                      },
                      {
                        time: "2:30 PM",
                        title: "Client Call",
                        color: "bg-blue-100",
                      },
                      {
                        time: "4:00 PM",
                        title: "Team Sync",
                        color: "bg-purple-100",
                      },
                    ].map((meeting, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border bg-white p-3"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`h-3 w-3 rounded-full ${meeting.color}`}
                          ></div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {meeting.title}
                            </p>
                            <p className="text-sm text-gray-500">
                              {meeting.time} • 30 min
                            </p>
                          </div>
                        </div>
                        <button className="rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-200">
                          Join
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -right-4 -top-4 h-14 w-14 animate-pulse-slow rounded-full bg-blue-200/30"></div>
              <div className="absolute -bottom-4 -left-4 h-10 w-10 animate-pulse-slow rounded-full bg-purple-200/30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Everything you need for
              <span className="text-blue-600"> seamless scheduling</span>
            </h2>
            <p className="text-lg text-gray-600">
              Powerful features that make scheduling meetings effortless for
              everyone
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "fas fa-robot",
                title: "AI Scheduling Assistant",
                desc: "Let AI find the perfect time for meetings based on preferences.",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: "fas fa-calendar-alt",
                title: "Smart Calendar Sync",
                desc: "Syncs with Google, Outlook, and Apple calendars in real-time.",
                color: "bg-green-100 text-green-600",
              },
              {
                icon: "fas fa-video",
                title: "Video Conferencing",
                desc: "Automatically adds Zoom, Google Meet, or Teams links.",
                color: "bg-purple-100 text-purple-600",
              },
              {
                icon: "fas fa-cogs",
                title: "Customizable Workflows",
                desc: "Set buffer times, meeting durations, and availability rules.",
                color: "bg-orange-100 text-orange-600",
              },
              {
                icon: "fas fa-users",
                title: "Group Scheduling",
                desc: "Find common availability for multiple participants instantly.",
                color: "bg-pink-100 text-pink-600",
              },
              {
                icon: "fas fa-shield-alt",
                title: "Enterprise Security",
                desc: "SOC 2 compliant with advanced security and privacy controls.",
                color: "bg-indigo-100 text-indigo-600",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg transition"
              >
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.color}`}
                >
                  <i className={`${feature.icon} text-xl`}></i>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-16 text-center text-3xl font-bold text-gray-900 md:text-4xl">
            How <span className="text-blue-600">Planly Works</span>
          </h2>
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Share Your Link",
                desc: "Share your personalized Planly link in your email signature, website, or anywhere.",
                icon: "fas fa-link",
              },
              {
                step: "02",
                title: "Let Them Pick Time",
                desc: "Recipients see your real-time availability and book a slot that works for them.",
                icon: "fas fa-calendar-check",
              },
              {
                step: "03",
                title: "Meet Automatically",
                desc: "Get notifications and calendar invites. No double-bookings, no confusion.",
                icon: "fas fa-video",
              },
            ].map((step, idx) => (
              <div key={idx} className="relative text-center">
                <div className="absolute left-1/2 -top-6 -translate-x-1/2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                    {step.step}
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-8 pt-12 shadow-lg">
                  <div className="mb-6 flex justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                      <i className={`${step.icon} text-3xl text-blue-600`}></i>
                    </div>
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-linear-to-r from-blue-600 to-purple-600 px-8 py-16 text-center text-white">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">
              Ready to simplify your scheduling?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-xl opacity-90">
              Join 50,000+ professionals who save hours every week with Planly
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="#"
                className="rounded-xl bg-white px-10 py-4 text-lg font-semibold text-blue-600 hover:bg-gray-100 hover:shadow-xl transition"
              >
                Start Free Trial
              </Link>
              <Link
                href="#"
                className="rounded-xl border-2 border-white bg-transparent px-10 py-4 text-lg font-semibold hover:bg-white/10 transition"
              >
                Schedule a Demo
              </Link>
            </div>
            <p className="mt-6 text-sm opacity-80">
              No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col justify-between md:flex-row md:items-center">
            <div className="mb-8 md:mb-0">
              <div className="mb-4 flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                  <span className="text-xl font-bold text-white">P</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">
                  Plan<span className="text-blue-600">ly</span>
                </span>
              </div>
              <p className="max-w-md text-gray-600">
                {
                  "The smart way to schedule meetings. Focus on your work, we'll handle the calendar."
                }
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              <div>
                <h4 className="mb-4 font-semibold text-gray-900">Product</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Use Cases
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-semibold text-gray-900">Company</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-semibold text-gray-900">Connect</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Twitter
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      LinkedIn
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition"
                    >
                      Support
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} Planly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
