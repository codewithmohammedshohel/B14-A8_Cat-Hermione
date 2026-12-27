import Link from "next/link";
import { CalendarDays, MapPin, Tag, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/api";

export default function EventCard({ event }) {
  const {
    _id,
    title,
    thumbnail,
    location,
    eventType,
    eventDate,
    description,
  } = event;

  return (
    <div className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm">
      <div className="relative h-52 overflow-hidden bg-base-200">
        <img
          src={thumbnail || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop"}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1f7a5a] shadow-sm">
            <Tag size={12} />
            {eventType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-base-content">
          {title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-base-content/70">
          {description}
        </p>

        <div className="mt-4 space-y-2 text-sm text-base-content/75">
          <p className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0 text-[#1f7a5a]" />
            <span className="truncate">{location}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays size={15} className="shrink-0 text-[#1f7a5a]" />
            <span>{formatDate(eventDate)}</span>
          </p>
        </div>

        <div className="mt-5 pt-2">
          <Link
            href={`/events/${_id}`}
            className="btn btn-brand btn-sm w-full gap-2"
          >
            View Event
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
