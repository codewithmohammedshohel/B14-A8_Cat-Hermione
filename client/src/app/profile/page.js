"use client";

import { useEffect, useState } from "react";
import { User, Mail, Image as ImageIcon, Save } from "lucide-react";
import toast from "react-hot-toast";
import AuthGuard from "@/components/AuthGuard";
import { useSession } from "@/lib/auth-client";
import { authClient } from "@/lib/auth-client";

function ProfileContent() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhotoURL(user.image || user.photoURL || "");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required.");
    if (!photoURL.trim()) return toast.error("Photo URL is required.");
    try {
      new URL(photoURL.trim());
    } catch {
      return toast.error("Please enter a valid photo URL.");
    }

    setSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: photoURL.trim(),
      });
      if (error) {
        toast.error(error.message || "Failed to update profile.");
        return;
      }
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const avatar = photoURL || user?.image || "https://i.ibb.co.com/7Jz7LqX/user-placeholder.png";

  return (
    <div className="bg-base-200/40 py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className="max-w-2xl">
          <span className="section-kicker">Your account</span>
          <h1 className="section-title">My Profile</h1>
          <p className="mt-4 text-base leading-7 text-base-content/70">
            View and update your profile information.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="avatar">
                <div className="w-28 rounded-full ring ring-[#1f7a5a]/20 ring-offset-2 ring-offset-base-100">
                  <img src={avatar} alt={name || "Profile"} referrerPolicy="no-referrer" />
                </div>
              </div>
              <h2 className="font-display mt-5 text-2xl font-bold text-base-content">{user?.name || "User"}</h2>
              <p className="mt-1 text-sm text-base-content/65 break-all">{user?.email}</p>
              <div className="mt-5 w-full rounded-2xl bg-base-200/60 p-4 text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-base-content/50">Account email</p>
                <p className="mt-1 text-sm font-medium text-base-content break-all">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm lg:col-span-2 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-base-content">Update profile</h3>
            <p className="mt-2 text-sm text-base-content/65">Change your name and profile photo URL.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Full name</label>
                <div className="relative">
                  <User size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input input-bordered w-full pl-11"
                    placeholder="Your full name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Email address</label>
                <div className="relative">
                  <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="email"
                    value={user?.email || ""}
                    className="input input-bordered w-full pl-11 bg-base-200/50"
                    disabled
                  />
                </div>
                <p className="mt-2 text-xs text-base-content/55">Email cannot be changed here.</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Photo URL</label>
                <div className="relative">
                  <ImageIcon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="url"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    className="input input-bordered w-full pl-11"
                    placeholder="https://example.com/photo.jpg"
                    required
                  />
                </div>
              </div>

              <button type="submit" disabled={saving || isPending} className="btn btn-brand gap-2 px-6">
                {saving ? <span className="loading loading-spinner loading-sm"></span> : <Save size={16} />}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}
