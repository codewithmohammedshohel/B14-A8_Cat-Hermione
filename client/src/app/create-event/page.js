"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, Image as ImageIcon, MapPin, Type, AlignLeft, Tag } from "lucide-react";
import toast from "react-hot-toast";
import AuthGuard from "@/components/AuthGuard";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const EVENT_TYPES = ["Cleanup", "Plantation", "Donation", "Blood Donation", "Health Camp", "Education", "Other"];

function getTodayStr() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function CreateEventForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const [form, setForm] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const minDate = getTodayStr();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.title.trim()) return "Event title is required.";
    if (form.title.trim().length < 5) return "Event title should be at least 5 characters.";
    if (!form.description.trim()) return "Event description is required.";
    if (form.description.trim().length < 20) return "Description should be at least 20 characters.";
    if (!form.eventType) return "Please select an event type.";
    if (!form.thumbnail.trim()) return "Thumbnail image URL is required.";
    try {
      new URL(form.thumbnail.trim());
    } catch {
      return "Please enter a valid thumbnail image URL.";
    }
    if (!form.location.trim()) return "Location is required.";
    if (!form.eventDate) return "Event date is required.";
    if (form.eventDate < minDate) return "Event date must be today or a future date.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) return toast.error(error);

    if (!user?.email) {
      return toast.error("You must be logged in to create an event.");
    }

    setSubmitting(true);
    try {
      await apiFetch(
        "/events",
        {
          method: "POST",
          body: JSON.stringify({
            title: form.title.trim(),
            description: form.description.trim(),
            eventType: form.eventType,
            thumbnail: form.thumbnail.trim(),
            location: form.location.trim(),
            eventDate: form.eventDate,
            creatorEmail: user.email,
            creatorName: user.name || "",
            creatorPhoto: user.image || user.photoURL || "",
          }),
        },
        user
      );

      toast.success("Event created successfully!");
      router.push("/events");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Failed to create event.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-base-200/40 py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className="mb-8 max-w-2xl">
          <span className="section-kicker">Make an impact</span>
          <h1 className="section-title">Create a New Event</h1>
          <p className="mt-4 text-base leading-7 text-base-content/70">
            Share your initiative with the community. Fill in the details below
            and invite others to join your cause.
          </p>
        </div>

        <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm sm:p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-base-content/80">Event title</label>
              <div className="relative">
                <Type size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Community Cleanup Drive in Mirpur"
                  className="input input-bordered w-full pl-11"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-base-content/80">Description</label>
              <div className="relative">
                <AlignLeft size={18} className="pointer-events-none absolute left-4 top-4 text-base-content/40" />
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the purpose of your event, who it helps, and what volunteers will do..."
                  className="textarea textarea-bordered min-h-[140px] w-full pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-base-content/80">Event type</label>
              <div className="relative">
                <Tag size={18} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-base-content/40" />
                <select
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                  className="select select-bordered w-full pl-11"
                  required
                >
                  <option value="">Select an event type</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-base-content/80">Event date</label>
              <div className="relative">
                <CalendarPlus size={18} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-base-content/40" />
                <input
                  type="date"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleChange}
                  min={minDate}
                  className="input input-bordered w-full pl-11"
                  required
                />
              </div>
              <p className="mt-2 text-xs text-base-content/55">Past dates are not allowed.</p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-base-content/80">Thumbnail image URL</label>
              <div className="relative">
                <ImageIcon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                <input
                  type="url"
                  name="thumbnail"
                  value={form.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/event-image.jpg"
                  className="input input-bordered w-full pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-base-content/80">Location</label>
              <div className="relative">
                <MapPin size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Mirpur 10, Dhaka"
                  className="input input-bordered w-full pl-11"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-2 mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-base-content/60">
                Creating as <span className="font-medium text-base-content">{user?.email}</span>
              </p>
              <button type="submit" disabled={submitting} className="btn btn-brand px-8">
                {submitting ? <span className="loading loading-spinner loading-sm"></span> : null}
                {submitting ? "Creating..." : "Create Event"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CreateEventPage() {
  return (
    <AuthGuard>
      <CreateEventForm />
    </AuthGuard>
  );
}
