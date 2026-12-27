"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, CalendarDays, MapPin, Eye, X, Plus } from "lucide-react";
import toast from "react-hot-toast";
import AuthGuard from "@/components/AuthGuard";
import { useSession } from "@/lib/auth-client";
import { apiFetch, formatDate } from "@/lib/api";

const EVENT_TYPES = ["Cleanup", "Plantation", "Donation", "Blood Donation", "Health Camp", "Education", "Other"];

function getTodayStr() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function ManageEventsContent() {
  const { data: session } = useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadEvents = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const data = await apiFetch(
        `/events/manage/mine?email=${encodeURIComponent(user.email)}`,
        { method: "GET" },
        user
      );
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to load your events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const openEdit = (event) => {
    setEditingEvent(event);
    setEditForm({
      title: event.title || "",
      description: event.description || "",
      eventType: event.eventType || "",
      thumbnail: event.thumbnail || "",
      location: event.location || "",
      eventDate: event.eventDate || "",
    });
  };

  const closeEdit = () => {
    setEditingEvent(null);
    setEditForm(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateEdit = () => {
    if (!editForm.title.trim()) return "Event title is required.";
    if (editForm.title.trim().length < 5) return "Event title should be at least 5 characters.";
    if (!editForm.description.trim()) return "Event description is required.";
    if (editForm.description.trim().length < 20) return "Description should be at least 20 characters.";
    if (!editForm.eventType) return "Please select an event type.";
    if (!editForm.thumbnail.trim()) return "Thumbnail image URL is required.";
    try { new URL(editForm.thumbnail.trim()); } catch { return "Please enter a valid thumbnail image URL."; }
    if (!editForm.location.trim()) return "Location is required.";
    if (!editForm.eventDate) return "Event date is required.";
    if (editForm.eventDate < getTodayStr()) return "Event date must be today or a future date.";
    return "";
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const error = validateEdit();
    if (error) return toast.error(error);

    setSaving(true);
    try {
      await apiFetch(
        `/events/${editingEvent._id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            title: editForm.title.trim(),
            description: editForm.description.trim(),
            eventType: editForm.eventType,
            thumbnail: editForm.thumbnail.trim(),
            location: editForm.location.trim(),
            eventDate: editForm.eventDate,
          }),
        },
        user
      );
      toast.success("Event updated successfully!");
      closeEdit();
      loadEvents();
    } catch (err) {
      toast.error(err.message || "Failed to update event.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiFetch(`/events/${deleteTarget._id}`, { method: "DELETE" }, user);
      toast.success("Event deleted successfully.");
      setDeleteTarget(null);
      setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
    } catch (err) {
      toast.error(err.message || "Failed to delete event.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-base-200/40 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="section-kicker">Your events</span>
            <h1 className="section-title">Manage Events</h1>
            <p className="mt-4 text-base leading-7 text-base-content/70">
              View, update, or remove the events you have created for the community.
            </p>
          </div>
          <Link href="/create-event" className="btn btn-brand gap-2">
            <Plus size={18} />
            Create Event
          </Link>
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-base-200 bg-base-100 p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="skeleton h-24 w-full rounded-xl sm:w-36"></div>
                    <div className="flex-1 space-y-3">
                      <div className="skeleton h-5 w-2/3"></div>
                      <div className="skeleton h-4 w-1/2"></div>
                      <div className="skeleton h-4 w-1/3"></div>
                    </div>
                    <div className="skeleton h-10 w-28"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a5a]/10 text-[#1f7a5a]">
                <CalendarDays size={28} />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-base-content">No events created yet</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-base-content/70">
                You haven&apos;t created any events. Start an initiative and bring your community together.
              </p>
              <Link href="/create-event" className="btn btn-brand mt-6 gap-2">
                <Plus size={16} /> Create Your First Event
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <div key={event._id} className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-sm">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                    <div className="h-28 w-full overflow-hidden rounded-xl bg-base-200 sm:w-44 lg:h-24 lg:w-36 shrink-0">
                      <img
                        src={event.thumbnail || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=600&auto=format&fit=crop"}
                        alt={event.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex rounded-full bg-[#1f7a5a]/10 px-3 py-1 text-xs font-semibold text-[#1f7a5a]">
                          {event.eventType}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-xl font-semibold text-base-content">{event.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-base-content/70">
                        <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-[#1f7a5a]" />{event.location}</span>
                        <span className="inline-flex items-center gap-2"><CalendarDays size={14} className="text-[#1f7a5a]" />{formatDate(event.eventDate)}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:justify-end">
                      <Link href={`/events/${event._id}`} className="btn btn-ghost btn-sm gap-2">
                        <Eye size={16} /> View
                      </Link>
                      <button onClick={() => openEdit(event)} className="btn btn-outline btn-sm gap-2 border-[#1f7a5a] text-[#1f7a5a] hover:bg-[#1f7a5a] hover:text-white">
                        <Pencil size={15} /> Update
                      </button>
                      <button onClick={() => setDeleteTarget(event)} className="btn btn-outline btn-sm gap-2 border-red-300 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600">
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingEvent && editForm && (
        <div className="modal modal-open">
          <div className="modal-box max-w-3xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-base-content">Update Event</h3>
                <p className="mt-1 text-sm text-base-content/65">Make changes to your event details below.</p>
              </div>
              <button onClick={closeEdit} className="btn btn-ghost btn-sm btn-circle" aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Event title</label>
                <input type="text" name="title" value={editForm.title} onChange={handleEditChange} className="input input-bordered w-full" required />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Description</label>
                <textarea name="description" value={editForm.description} onChange={handleEditChange} className="textarea textarea-bordered min-h-[120px] w-full" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Event type</label>
                <select name="eventType" value={editForm.eventType} onChange={handleEditChange} className="select select-bordered w-full" required>
                  <option value="">Select an event type</option>
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Event date</label>
                <input type="date" name="eventDate" value={editForm.eventDate} onChange={handleEditChange} min={getTodayStr()} className="input input-bordered w-full" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Thumbnail image URL</label>
                <input type="url" name="thumbnail" value={editForm.thumbnail} onChange={handleEditChange} className="input input-bordered w-full" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Location</label>
                <input type="text" name="location" value={editForm.location} onChange={handleEditChange} className="input input-bordered w-full" required />
              </div>

              <div className="modal-action md:col-span-2 mt-2">
                <button type="button" onClick={closeEdit} className="btn btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="btn btn-brand px-6">
                  {saving ? <span className="loading loading-spinner loading-sm"></span> : null}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
          <button className="modal-backdrop" onClick={closeEdit} aria-label="Close modal">close</button>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-display text-2xl font-bold text-base-content">Delete Event</h3>
            <p className="mt-3 text-sm leading-6 text-base-content/70">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">{deleteTarget.title}</span>?
              This action cannot be undone.
            </p>
            <div className="modal-action">
              <button onClick={() => setDeleteTarget(null)} className="btn btn-ghost" disabled={deleting}>Cancel</button>
              <button onClick={handleDelete} className="btn bg-red-600 text-white hover:bg-red-700 border-none" disabled={deleting}>
                {deleting ? <span className="loading loading-spinner loading-sm"></span> : null}
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
          <button className="modal-backdrop" onClick={() => !deleting && setDeleteTarget(null)} aria-label="Close modal">close</button>
        </div>
      )}
    </div>
  );
}

export default function ManageEventsPage() {
  return (
    <AuthGuard>
      <ManageEventsContent />
    </AuthGuard>
  );
}
