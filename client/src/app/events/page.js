"use client";

import { useEffect, useState } from "react";
import { Search, Filter, CalendarDays } from "lucide-react";
import EventCard from "@/components/EventCard";
import EventCardSkeleton from "@/components/EventCardSkeleton";
import { API_BASE } from "@/lib/api";

const EVENT_TYPES = ["all", "Cleanup", "Plantation", "Donation", "Blood Donation", "Health Camp", "Education", "Other"];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("all");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const fetchEvents = async (selectedType, searchText) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedType && selectedType !== "all") params.set("type", selectedType);
      if (searchText) params.set("search", searchText);
      const res = await fetch(`${API_BASE}/events?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load events", err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents(type, query);
  }, [type, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search.trim());
  };

  return (
    <div className="bg-base-100">
      {/* Header */}
      <section className="border-b border-base-200 bg-base-200/40">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6 lg:py-16">
          <span className="section-kicker">Explore</span>
          <h1 className="section-title">Upcoming Events</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-base-content/70">
            Browse community-driven social development events happening near you.
            Find a cause you care about and join hands with others.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end">
            <form onSubmit={handleSearch} className="flex-1">
              <label className="mb-2 block text-sm font-medium text-base-content/80">
                Search by event name
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search events..."
                    className="input input-bordered w-full pl-11"
                  />
                </div>
                <button type="submit" className="btn btn-brand px-6">
                  Search
                </button>
              </div>
            </form>

            <div className="w-full md:w-64">
              <label className="mb-2 block text-sm font-medium text-base-content/80">
                <span className="inline-flex items-center gap-2"><Filter size={14} /> Event type</span>
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="select select-bordered w-full"
              >
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t === "all" ? "All Types" : t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* List */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-14">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-base-content/60">
            {loading ? "Loading events..." : `${events.length} event${events.length === 1 ? "" : "s"} found`}
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : events.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a5a]/10 text-[#1f7a5a]">
              <CalendarDays size={28} />
            </div>
            <h3 className="font-display mt-5 text-2xl font-semibold text-base-content">
              No upcoming events found
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-base-content/70">
              {query || type !== "all"
                ? "Try adjusting your search or filter to see more events."
                : "There are no upcoming events right now. Check back soon or create one yourself."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
