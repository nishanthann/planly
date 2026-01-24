"use client";

import { SignIn } from "@clerk/nextjs";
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
  Mail,
  Key,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [isMagicLink, setIsMagicLink] = useState(false);

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-100/50 blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 h-32 w-32 rounded-full bg-cyan-100/30 blur-2xl"></div>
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
              <Link href="/register">
                {"Don't have an account?"}{" "}
                <span className="ml-1 font-semibold text-blue-600">
                  Sign up
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container relative mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Column - Welcome & Features */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700">
                    Welcome back!
                  </span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                  Log in to your
                  <span className="block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Planly account
                  </span>
                </h1>
                <p className="text-lg text-gray-600">
                  Access your dashboard, meetings, and scheduling tools
                </p>
              </div>

              {/* Quick Stats */}
              <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 backdrop-blur-sm">
                <div className="mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">
                    Your Scheduled Meetings
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">12</div>
                    <div className="text-sm text-gray-600">Today</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">42</div>
                    <div className="text-sm text-gray-600">This Week</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-600">156</div>
                    <div className="text-sm text-gray-600">This Month</div>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">
                  {"What you'll get back:"}
                </h3>
                <div className="grid gap-3">
                  {[
                    "AI-powered scheduling recommendations",
                    "Calendar sync across all devices",
                    "Meeting analytics and insights",
                    "Team collaboration tools",
                    "Customizable booking pages",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100">
                        <CheckCircle className="h-3 w-3 text-blue-600" />
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Login Form */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-md">
                {/* Toggle between Password & Magic Link */}
                <div className="mb-6 flex rounded-xl bg-gray-100 p-1">
                  <button
                    onClick={() => setIsMagicLink(false)}
                    className={`flex-1 rounded-lg px-4 py-2 text-center text-sm font-medium transition-all ${
                      !isMagicLink
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Key className="mr-2 inline h-4 w-4" />
                    Password
                  </button>
                  <button
                    onClick={() => setIsMagicLink(true)}
                    className={`flex-1 rounded-lg px-4 py-2 text-center text-sm font-medium transition-all ${
                      isMagicLink
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Mail className="mr-2 inline h-4 w-4" />
                    Magic Link
                  </button>
                </div>

                <Card className="border-gray-200 shadow-xl backdrop-blur-sm">
                  <CardHeader className="space-y-1 border-b pb-6">
                    <CardTitle className="text-2xl font-bold">
                      {isMagicLink ? "Get a magic link" : "Welcome back"}
                    </CardTitle>
                    <CardDescription>
                      {isMagicLink
                        ? "We'll email you a secure link to log in instantly"
                        : "Enter your credentials to access your account"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    {/* Clerk SignIn Component */}
                    <div className="clerk-signin-wrapper">
                      <SignIn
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
                            formFieldInput__identifier: isMagicLink
                              ? "border-blue-300 bg-blue-50"
                              : "",
                            formButtonPrimary:
                              "w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all hover:shadow-lg",
                            footer: "text-center text-sm text-gray-600",
                            footerActionLink:
                              "text-blue-600 font-semibold hover:text-blue-700",
                            formFieldAction:
                              "text-blue-600 hover:text-blue-700 font-medium",
                            formFieldArrow: "text-blue-600",
                            identityPreviewEditButton:
                              "text-blue-600 hover:text-blue-700",
                          },
                          variables: {
                            colorPrimary: "#2563eb",
                            colorBackground: "#ffffff",
                            colorText: "#1f2937",
                            colorTextSecondary: "#6b7280",
                            colorDanger: "#ef4444",
                            colorSuccess: "#10b981",
                          },
                        }}
                        routing="path"
                        path="/login"
                        signUpUrl="/register"
                        redirectUrl="/dashboard"
                        forceRedirectUrl="/dashboard"
                      />
                    </div>

                    {/* Alternative Login Options */}
                    <div className="mt-6 space-y-3">
                      <Button variant="outline" className="w-full" asChild>
                        <Link href="/forgot-password">
                          <Key className="mr-2 h-4 w-4" />
                          Forgot your password?
                        </Link>
                      </Button>
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="bg-white px-2 text-gray-500">
                            Or continue with
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="w-full">
                          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                            />
                          </svg>
                          Google
                        </Button>
                        <Button variant="outline" className="w-full">
                          <svg
                            className="mr-2 h-4 w-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub
                        </Button>
                      </div>
                    </div>

                    {/* Sign Up Link */}
                    <div className="mt-8 text-center">
                      <p className="text-gray-600">
                        Dont have an account?{" "}
                        <Link
                          href="/register"
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          Sign up for free
                        </Link>
                      </p>
                      <p className="mt-2 text-sm text-gray-500">
                        No credit card required. 14-day free trial.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Mobile App Download */}
                <div className="mt-6 rounded-xl border border-gray-200 bg-white/80 p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
                        <Smartphone className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Get the mobile app
                        </p>
                        <p className="text-sm text-gray-500">
                          Schedule on the go
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sign Up Link */}
      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 md:hidden">
        <div className="text-center">
          <span className="text-gray-600">{"Don't have an account?"}</span>
          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign up
          </Link>
        </div>
      </div>

      {/* Custom CSS for Clerk */}
      <style jsx global>{`
        .clerk-signin-wrapper {
          --clerk-primary: #2563eb;
          --clerk-primary-dark: #1d4ed8;
          --clerk-border: #e5e7eb;
          --clerk-text: #374151;
          --clerk-text-secondary: #6b7280;
        }

        .cl-signIn-root .cl-card {
          box-shadow: none !important;
          border: none !important;
        }

        .cl-signIn-start .cl-formFieldInput:focus {
          border-color: var(--clerk-primary) !important;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1) !important;
        }

        .cl-signIn-start .cl-formButtonPrimary {
          background: linear-gradient(
            135deg,
            var(--clerk-primary),
            #7c3aed
          ) !important;
          transition: all 0.2s ease !important;
        }

        .cl-signIn-start .cl-formButtonPrimary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.3) !important;
        }

        .cl-signIn-start .cl-footerActionLink {
          color: var(--clerk-primary) !important;
          font-weight: 600 !important;
        }

        .cl-signIn-start .cl-alternativeMethodsBlockButton {
          border-color: var(--clerk-border) !important;
          color: var(--clerk-text) !important;
        }

        .cl-signIn-start .cl-alternativeMethodsBlockButton:hover {
          background: #f9fafb !important;
        }

        .cl-signIn-start .cl-dividerLine {
          background: var(--clerk-border) !important;
        }

        .cl-signIn-start .cl-alert {
          border-radius: 8px !important;
        }

        .cl-signIn-start .cl-formFieldInput__identifier {
          font-weight: 500 !important;
        }

        .cl-signIn-start .cl-formFieldAction:hover {
          color: var(--clerk-primary-dark) !important;
        }
      `}</style>
    </main>
  );
}
