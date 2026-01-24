import { Button } from "@/components/ui/button";
import { Calendar, Plus } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen animate-fade-in">
      {/* Header with Gradient Background */}
      <div className="relative overflow-hidden py-12">
        {/* <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-100/50 blur-3xl"></div>
        </div> */}

        <div className="container relative mx-auto px-4">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-purple-600">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
                  My Events
                </h1>
              </div>
              <p className="text-lg text-gray-600">
                Manage all your meetings and appointments in one place
              </p>
            </div>

            <Button
              className="group h-auto gap-3 bg-linear-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
              asChild
            >
              <Link href="/events/new">
                <Plus className="h-5 w-5 transition-transform group-hover:rotate-90" />
                Create New Event
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
