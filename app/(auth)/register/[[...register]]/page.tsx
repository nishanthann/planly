"use client";
import { SignUp } from "@clerk/nextjs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  Globe,
  Shield,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-100/50 blur-3xl"></div>
        <div className="absolute top-1/4 left-1/4 h-40 w-40 rounded-full bg-cyan-100/30 blur-2xl"></div>
      </div>

      {/* Header */}
      <header className="relative px-6 py-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
            <ArrowLeft className="h-5 w-5 text-gray-600 transition-transform group-hover:-translate-x-1" />
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                Plan<span className="text-blue-600">ly</span>
              </span>
            </div>
          </Link>
          <div className="hidden md:block">
            <Button variant="ghost" asChild>
              <Link href="/login">
                Already have an account?{" "}
                <span className="ml-1 font-semibold text-blue-600">
                  Sign in
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container relative mx-auto px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Column - Benefits & Features */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                  Join{" "}
                  <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Planly
                  </span>
                  <br />
                  and schedule smarter
                </h1>
                <p className="text-lg text-gray-600">
                  Join 50,000+ professionals who save hours every week with
                  intelligent scheduling
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  {
                    icon: Zap,
                    title: "AI-Powered Scheduling",
                    description:
                      "Let our AI find the perfect time for meetings automatically",
                  },
                  {
                    icon: Globe,
                    title: "Calendar Sync Everywhere",
                    description:
                      "Connect with Google, Outlook, Apple & 10+ other calendars",
                  },
                  {
                    icon: Shield,
                    title: "Enterprise-Grade Security",
                    description: "SOC 2 compliant with end-to-end encryption",
                  },
                  {
                    icon: CheckCircle,
                    title: "Free Forever Plan",
                    description:
                      "Get started with unlimited meetings on our free plan",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white/50 p-4 backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                      <feature.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 backdrop-blur-sm">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">50K+</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      2M+
                    </div>
                    <div className="text-sm text-gray-600">Meetings/Month</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-600">4.9★</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - SignUp Form */}
            <div className="flex items-center justify-center">
              <Card className="w-full max-w-md border-gray-200 shadow-xl backdrop-blur-sm">
                <CardHeader className="space-y-1 border-b pb-6">
                  <CardTitle className="text-2xl font-bold">
                    Create your account
                  </CardTitle>
                  <CardDescription>
                    Start your 14-day free trial. No credit card required.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  {/* Clerk SignUp Component */}
                  <div className="clerk-signup-wrapper">
                    <SignUp
                      appearance={{
                        elements: {
                          rootBox: "w-full",
                          card: "shadow-none border-0 p-0",
                          headerTitle: "hidden",
                          headerSubtitle: "hidden",
                          socialButtonsBlockButton:
                            "w-full flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 transition-colors",
                          socialButtonsBlockButtonText: "text-sm font-medium",
                          dividerLine: "bg-gray-200",
                          dividerText: "text-gray-500 text-sm",
                          formFieldLabel: "text-sm font-medium text-gray-700",
                          formFieldInput:
                            "border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors",
                          formButtonPrimary:
                            "w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all hover:shadow-lg",
                          footer: "text-center text-sm text-gray-600",
                          footerActionLink:
                            "text-blue-600 font-semibold hover:text-blue-700",
                        },
                        variables: {
                          colorPrimary: "#2563eb",
                          colorBackground: "#ffffff",
                          colorText: "#1f2937",
                          colorTextSecondary: "#6b7280",
                        },
                      }}
                      routing="path"
                      path="/register"
                      signInUrl="/login"
                      redirectUrl="/events"
                      afterSignUpUrl="/events"
                    />
                  </div>

                  {/* Terms & Privacy */}
                  <p className="mt-6 text-center text-xs text-gray-500">
                    By signing up, you agree to our{" "}
                    <a
                      href="/terms"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-white px-2 text-gray-500">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  {/* Alternative Sign In */}
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/login">
                        <Calendar className="mr-2 h-4 w-4" />
                        Sign in with existing account
                      </Link>
                    </Button>
                    <Button variant="ghost" className="w-full" asChild>
                      <Link href="/demo">Try demo first</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 text-center">
            <p className="mb-6 text-sm font-medium text-gray-600">
              TRUSTED BY TEAMS AT
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
              {["Notion", "Figma", "Linear", "Vercel", "Stripe", "GitHub"].map(
                (company) => (
                  <div
                    key={company}
                    className="text-xl font-semibold text-gray-500"
                  >
                    {company}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sign In Link */}
      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 md:hidden">
        <div className="text-center">
          <span className="text-gray-600">Already have an account? </span>
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>

      {/* Custom CSS for Clerk */}
      <style jsx global>{`
        .clerk-signup-wrapper {
          --clerk-primary: #2563eb;
          --clerk-primary-dark: #1d4ed8;
          --clerk-border: #e5e7eb;
          --clerk-text: #374151;
          --clerk-text-secondary: #6b7280;
        }

        .cl-signUp-root .cl-card {
          box-shadow: none !important;
          border: none !important;
        }

        .cl-signUp-start .cl-formFieldInput:focus {
          border-color: var(--clerk-primary) !important;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1) !important;
        }

        .cl-signUp-start .cl-formButtonPrimary {
          background: linear-gradient(
            135deg,
            var(--clerk-primary),
            #7c3aed
          ) !important;
          transition: all 0.2s ease !important;
        }

        .cl-signUp-start .cl-formButtonPrimary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.3) !important;
        }

        .cl-signUp-start .cl-footerActionLink {
          color: var(--clerk-primary) !important;
          font-weight: 600 !important;
        }

        .cl-signUp-start .cl-dividerLine {
          background: var(--clerk-border) !important;
        }

        .cl-signUp-start .cl-alert {
          border-radius: 8px !important;
        }
      `}</style>
    </main>
  );
}
