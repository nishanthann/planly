import EventCard from "@/components/cards/EventCard";
import { Button } from "@/components/ui/button";
import { getEvents } from "@/server/actions/events";
import { auth } from "@clerk/nextjs/server";
import { Calendar, CalendarPlus, CalendarRange, Plus } from "lucide-react";
import Link from "next/link";

export default async function EventsPage() {
  // Get the authenticated user's ID
  const { userId, redirectToSignIn } = await auth();

  // Redirect to sign-in page if user is not authenticated
  if (!userId) return redirectToSignIn();

  const events = await getEvents(userId);

  return (
    <div className="min-h-screen animate-fade-in">
      {/* Header with Gradient Background */}
      <div className="relative overflow-hidden py-12">
        <div className="container relative mx-auto px-4">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600">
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
              className="group h-auto gap-3 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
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

      {/* Events Grid or Empty State */}
      <div className="container mx-auto px-4 pb-12">
        {events.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {events.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 rounded-full bg-gray-100 p-4">
              <CalendarRange className="h-16 w-16 text-gray-500" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              No events yet
            </h2>
            <p className="mb-8 max-w-md text-gray-600">
              {` You don't have any events scheduled. Create your first event to get started with Planly.`}
            </p>
            <Button
              className="gap-3 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 text-lg font-semibold text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
              asChild
            >
              <Link href="/events/new">
                <CalendarPlus className="mr-2 h-5 w-5" />
                Create Your First Event
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
