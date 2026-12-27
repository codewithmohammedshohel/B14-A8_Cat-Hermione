"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Users,
  MapPin,
  Sparkles,
  HandHeart,
  ShieldCheck,
  Megaphone,
  Leaf,
  Mail,
} from "lucide-react";
import EventCard from "@/components/EventCard";
import EventCardSkeleton from "@/components/EventCardSkeleton";
import { API_BASE } from "@/lib/api";
import toast from "react-hot-toast";

const features = [
  {
    icon: CalendarDays,
    title: "Create Meaningful Events",
    description:
      "Launch community initiatives in minutes with clear details, dates, and locations so people can show up and help.",
  },
  {
    icon: Users,
    title: "Bring People Together",
    description:
      "Connect volunteers, neighbors, and organizers around causes that matter in your local area.",
  },
  {
    icon: MapPin,
    title: "Track Local Impact",
    description:
      "Discover what's happening nearby, join upcoming drives, and keep your community efforts organized in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Simple & Trusted",
    description:
      "Manage your own events, see who you're joining, and participate with confidence through a secure platform.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop",
    alt: "Volunteers working together in a community",
    title: "Community Cleanup",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=900&auto=format&fit=crop",
    alt: "Donation boxes being prepared",
    title: "Donation Drive",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=900&auto=format&fit=crop",
    alt: "Planting a young tree",
    title: "Tree Plantation",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=900&auto=format&fit=crop",
    alt: "Community support and care",
    title: "Supporting Families",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=900&auto=format&fit=crop",
    alt: "Volunteers smiling during an event",
    title: "Volunteer Spirit",
    span: "",
  },
];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/events/upcoming?limit=6`, {
          cache: "no-store",
        });
        const data = await res.json();
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load upcoming events", err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks for subscribing! We'll keep you posted.");
    setEmail("");
  };

  return (
    <div>
      {/* Banner / Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1800&auto=format&fit=crop"
            alt="Community volunteers joining hands"
            className="h-full w-full object-cover"
          />
          <div className="hero-overlay-gradient absolute inset-0"></div>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2 lg:items-center lg:px-6 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/95 backdrop-blur">
              <Sparkles size={15} className="text-[#f2c86a]" />
              Together, we make change happen
            </span>
            <h1 className="font-display mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Small acts,{" "}
              <span className="text-[#9be3c2]">big impact</span> in your
              community.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              HelpingHands connects people who care. Discover local social
              development events, volunteer your time, or create an initiative
              that brings hope and support to those who need it most.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/events" className="btn btn-brand gap-2 px-7">
                Explore Events
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/create-event"
                className="btn gap-2 border-white/40 bg-white/10 px-7 text-white hover:bg-white/20"
              >
                Create an Event
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="font-display text-3xl font-bold text-white">500+</p>
                <p className="text-sm text-white/75">Volunteers inspired</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white">100+</p>
                <p className="text-sm text-white/75">Community events</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white">20+</p>
                <p className="text-sm text-white/75">Local areas reached</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="ml-auto max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2a93b] text-[#1a2e26]">
                  <HandHeart size={24} />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Make a difference today
                  </p>
                  <p className="text-sm text-white/75">Your time can change a life</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  { icon: Leaf, text: "Join a tree plantation drive near you" },
                  { icon: HandHeart, text: "Support donation campaigns for families" },
                  { icon: Users, text: "Meet people who care about the same causes" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1f7a5a] text-white">
                      <item.icon size={18} />
                    </div>
                    <p className="text-sm leading-6 text-white/90">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-base-100 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-kicker">Why HelpingHands</span>
            <h2 className="section-title">Everything you need to serve your community</h2>
            <p className="mt-4 text-base leading-7 text-base-content/70">
              A simple platform built to turn good intentions into real action.
              From planning to participation, we've got you covered.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="card-hover rounded-2xl border border-base-200 bg-base-100 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1f7a5a]/10 text-[#1f7a5a]">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-base-content">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-base-content/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-base-200/60 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="section-kicker">Upcoming Events</span>
              <h2 className="section-title">Join a cause happening near you</h2>
              <p className="mt-4 text-base leading-7 text-base-content/70">
                Discover the latest community initiatives and lend a hand where it
                matters most.
              </p>
            </div>
            <Link href="/events" className="btn btn-outline gap-2 border-[#1f7a5a] text-[#1f7a5a] hover:bg-[#1f7a5a] hover:text-white">
              View All Events
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <EventCardSkeleton key={i} />
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a5a]/10 text-[#1f7a5a]">
                <CalendarDays size={28} />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-base-content">
                No upcoming events yet
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-base-content/70">
                Be the first to spark change in your community. Create an event
                and invite others to join.
              </p>
              <Link href="/create-event" className="btn btn-brand mt-6 gap-2">
                Create the First Event
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-base-100 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-kicker">Our Gallery</span>
            <h2 className="section-title">Moments of kindness in action</h2>
            <p className="mt-4 text-base leading-7 text-base-content/70">
              A glimpse of the community spirit that drives every HelpingHands
              initiative.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`group relative min-h-[220px] overflow-hidden rounded-2xl ${img.span}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="font-display text-lg font-semibold text-white">
                    {img.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-base-200/60 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#1f7a5a] px-8 py-12 text-white lg:grid-cols-2 lg:px-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/95">
                <Megaphone size={15} />
                Stay in the loop
              </span>
              <h2 className="font-display mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Never miss a chance to help.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-white/85">
                Subscribe to our newsletter and get updates about upcoming
                community events, volunteer opportunities, and stories of impact
                from your area.
              </p>
            </div>
            <div>
              <form onSubmit={handleNewsletter} className="rounded-2xl bg-white/10 p-6 backdrop-blur">
                <label className="mb-2 block text-sm font-medium text-white/90">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="input w-full border-white/20 bg-white/10 pl-11 text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none"
                    />
                  </div>
                  <button type="submit" className="btn border-none bg-[#f2a93b] px-6 text-[#1a2e26] hover:bg-[#e09a2f]">
                    Subscribe
                  </button>
                </div>
                <p className="mt-3 text-xs text-white/65">
                  No spam, ever. Just meaningful community updates.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
