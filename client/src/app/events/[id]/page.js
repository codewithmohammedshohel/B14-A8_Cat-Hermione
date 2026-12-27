"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Tag,
  ArrowLeft,
  User,
  Mail,
  CheckCircle2,
  Clock,
} from "lucide-react";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { API_BASE, apiFetch, formatDate, isUpcoming } from "@/lib/api";

function EventDetailsInner() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending: sessionLoading } = useSession();
  const user = session?.user;

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);
  const [checkingJoined, setCheckingJoined] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await fetch(`${API_BASE}/events/${id}`, { cache: "no-store" });
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Failed to load event");
        setEvent(data);
      } catch (err) {
        console.error(err);
        toast.error("Could not load this event.");
      } finally {
        setLoading(false);
      }
    };
    if (id) loadEvent();
  }, [id]);

  useEffect(() => {
    const checkJoined = async () => {
      if (!user?.email || !id) return;
      setCheckingJoined(true);
      try {
        const data = await apiFetch(
          `/events/${id}/joined?email=${encodeURIComponent(user.email)}`,
          { method: "GET" },
          user
        );
        setJoined(!!data.joined);
      } catch (err) {
        // ignore; user may not be joined
      } finally {
        setCheckingJoined(false);
      }
    };
    checkJoined();
  }, [user?.email, id]);

  const handleJoin = async () => {
    if (!user) {
      toast.error("Please log in to join this event.");
      router.push(`/login?next=${encodeURIComponent(`/events/${id}`)}`);
      return;
    }

    if (joined) {
      toast("You have already joined this event.");
      return;
    }

    setJoining(true);
    try {
      await apiFetch(
        `/events/${id}/join`,
        {
          method: "POST",
          body: JSON.stringify({
            userEmail: user.email,
            userName: user.name || "",
            userPhoto: user.image || user.photoURL || "",
          }),
        },
        user
      );
      setJoined(true);
      toast.success("You have joined this event!");
    } catch (err) {
      if (err.status === 409) {
        setJoined(true);
        toast("You have already joined this event.");
      } else {
        toast.error(err.message || "Failed to join the event.");
      }
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="skeleton h-6 w-40"></div>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="skeleton h-[420px] w-full rounded-2xl"></div>
          <div>
            <div className="skeleton h-8 w-32"></div>
            <div className="skeleton mt-4 h-12 w-4/5"></div>
            <div className="skeleton mt-4 h-4 w-full"></div>
            <div className="skeleton mt-2 h-4 w-full"></div>
            <div className="skeleton mt-2 h-4 w-2/3"></div>
            <div className="skeleton mt-8 h-24 w-full rounded-xl"></div>
            <div className="skeleton mt-8 h-12 w-40 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-base-200 text-base-content/50">
          <CalendarDays size={30} />
        </div>
        <h1 className="font-display mt-6 text-3xl font-bold text-base-content">Event not found</h1>
        <p className="mt-3 text-base-content/70">
          The event you are looking for may have been removed or the link is incorrect.
        </p>
        <Link href="/events" className="btn btn-brand mt-6 gap-2">
          <ArrowLeft size={16} /> Back to Events
        </Link>
      </div>
    );
  }

  const upcoming = isUpcoming(event.eventDate);

  return (
    <div className="bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6 lg:py-14">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-base-content/70 transition hover:text-[#1f7a5a]"
        >
          <ArrowLeft size={16} />
          Back to Upcoming Events
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl border border-base-200 bg-base-200">
            <img
              src={event.thumbnail || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop"}
              alt={event.title}
              className="h-[340px] w-full object-cover sm:h-[440px]"
            />
          </div>

          {/* Details */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f7a5a]/10 px-3 py-1 text-xs font-semibold text-[#1f7a5a]">
                <Tag size={12} />
                {event.eventType}
              </span>
              {upcoming ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <Clock size={12} />
                  Upcoming
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-base-200 px-3 py-1 text-xs font-semibold text-base-content/60">
                  Past Event
                </span>
              )}
            </div>

            <h1 className="font-display mt-5 text-3xl font-bold leading-tight text-base-content sm:text-4xl">
              {event.title}
            </h1>

            <p className="mt-5 text-base leading-7 text-base-content/75">
              {event.description}
            </p>

            <div className="mt-8 grid gap-4 rounded-2xl border border-base-200 bg-base-200/40 p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f7a5a]/10 text-[#1f7a5a]">
                  <CalendarDays size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">Event Date</p>
                  <p className="mt-1 text-sm font-medium text-base-content">{formatDate(event.eventDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f7a5a]/10 text-[#1f7a5a]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">Location</p>
                  <p className="mt-1 text-sm font-medium text-base-content">{event.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f7a5a]/10 text-[#1f7a5a]">
                  <User size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">Organizer</p>
                  <p className="mt-1 text-sm font-medium text-base-content">{event.creatorName || "Community Organizer"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f7a5a]/10 text-[#1f7a5a]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">Contact</p>
                  <p className="mt-1 break-all text-sm font-medium text-base-content">{event.creatorEmail}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {joined ? (
                <button disabled className="btn btn-success gap-2 text-white">
                  <CheckCircle2 size={18} />
                  Already Joined
                </button>
              ) : (
                <button
                  onClick={handleJoin}
                  disabled={joining || checkingJoined || sessionLoading}
                  className="btn btn-brand gap-2 px-8"
                >
                  {(joining || checkingJoined) && (
                    <span className="loading loading-spinner loading-sm"></span>
                  )}
                  {joining ? "Joining..." : "Join Event"}
                </button>
              )}

              {!user && !sessionLoading && (
                <p className="text-sm text-base-content/60">
                  You need to{" "}
                  <Link href={`/login?next=${encodeURIComponent(`/events/${id}`)}`} className="font-medium text-[#1f7a5a] underline underline-offset-2">
                    log in
                  </Link>{" "}
                  to join this event.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function EventDetailsPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><span className="loading loading-spinner loading-lg text-[#1f7a5a]"></span></div>}>
      <EventDetailsInner />
    </Suspense>
  );
}
