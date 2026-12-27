"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, Tag, ArrowRight, HeartHandshake } from "lucide-react";
import toast from "react-hot-toast";
import AuthGuard from "@/components/AuthGuard";
import { useSession } from "@/lib/auth-client";
import { apiFetch, formatDate } from "@/lib/api";

function JoinedEventsContent() {
  const { data: session } = useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.email) return;
      setLoading(true);
      try {
        const data = await apiFetch(
          `/joined?email=${encodeURIComponent(user.email)}`,
          { method: "GET" },
          user
        );
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to load joined events.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.email]);

  return (
    <div className="bg-base-200/40 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="max-w-2xl">
          <span className="section-kicker">Your impact</span>
          <h1 className="section-title">Joined Events</h1>
          <p className="mt-4 text-base leading-7 text-base-content/70">
            Here are the community events you have signed up to participate in,
            sorted by date.
          </p>
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-base-200 bg-base-100">
                  <div className="skeleton h-48 w-full rounded-none"></div>
                  <div className="p-5 space-y-3">
                    <div className="skeleton h-5 w-2/3"></div>
                    <div className="skeleton h-4 w-1/2"></div>
                    <div className="skeleton h-4 w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a5a]/10 text-[#1f7a5a]">
                <HeartHandshake size={28} />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-base-content">
                You haven&apos;t joined any events yet
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-base-content/70">
                Explore upcoming community events and join a cause that matters to you.
              </p>
              <Link href="/events" className="btn btn-brand mt-6 gap-2">
                Explore Events <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((item) => (
                <div
                  key={item._id}
                  className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm"
                >
                  <div className="relative h-48 overflow-hidden bg-base-200">
                    <img
                      src={item.eventThumbnail || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop"}
                      alt={item.eventTitle}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1f7a5a] shadow-sm">
                        <Tag size={12} />
                        {item.eventType}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-semibold leading-snug text-base-content">
                      {item.eventTitle}
                    </h3>
                    <div className="mt-4 space-y-2 text-sm text-base-content/75">
                      <p className="flex items-center gap-2">
                        <MapPin size={15} className="shrink-0 text-[#1f7a5a]" />
                        <span className="truncate">{item.eventLocation}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} className="shrink-0 text-[#1f7a5a]" />
                        <span>{formatDate(item.eventDate)}</span>
                      </p>
                    </div>
                    <div className="mt-5 pt-2">
                      <Link
                        href={`/events/${item.eventId}`}
                        className="btn btn-outline btn-sm w-full gap-2 border-[#1f7a5a] text-[#1f7a5a] hover:bg-[#1f7a5a] hover:text-white"
                      >
                        View Event
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JoinedEventsPage() {
  return (
    <AuthGuard>
      <JoinedEventsContent />
    </AuthGuard>
  );
}
