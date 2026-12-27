"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Mail, Lock, Eye, EyeOff, Image as ImageIcon, Leaf } from "lucide-react";
import toast from "react-hot-toast";
import { signUp, signIn } from "@/lib/auth-client";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
    </svg>
  );
}

function validatePassword(password) {
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter.";
  }
  return "";
}

function RegisterInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) return toast.error("Name is required.");
    if (!email.trim()) return toast.error("Email is required.");
    if (!photoURL.trim()) return toast.error("Photo URL is required.");

    try {
      new URL(photoURL.trim());
    } catch {
      return toast.error("Please enter a valid photo URL.");
    }

    const passwordError = validatePassword(password);
    if (passwordError) return toast.error(passwordError);

    setLoading(true);
    try {
      const { data, error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photoURL.trim(),
        photoURL: photoURL.trim(),
        callbackURL: next,
      });

      if (error) {
        toast.error(error.message || "Registration failed. Please try again.");
        return;
      }

      toast.success("Account created successfully!");
      router.push(next);
      router.refresh();
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signIn.social({
        provider: "google",
        callbackURL: next,
      });
    } catch (err) {
      toast.error("Google sign-in failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="bg-base-200/40 px-4 py-14 lg:py-20">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-base-200 bg-base-100 shadow-sm lg:grid-cols-2">
        {/* Left panel */}
        <div className="relative hidden bg-[#1f7a5a] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1593113630400-ea4288922497?q=80&w=1200&auto=format&fit=crop"
              alt="Volunteers helping the community"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white">
                <Leaf size={22} />
              </span>
              <span className="font-display text-2xl font-bold">HelpingHands</span>
            </Link>
          </div>
          <div className="relative">
            <h2 className="font-display text-4xl font-bold leading-tight">
              Be part of something bigger.
            </h2>
            <p className="mt-4 max-w-sm text-white/85 leading-7">
              Create an account to start organizing events, joining local causes,
              and making a real difference in your community.
            </p>
          </div>
          <p className="relative text-sm text-white/70">
            One community. Many helping hands.
          </p>
        </div>

        {/* Form */}
        <div className="p-8 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="mb-8 lg:hidden">
              <Link href="/" className="inline-flex items-center gap-2 text-[#1f7a5a]">
                <Leaf size={22} />
                <span className="font-display text-xl font-bold">HelpingHands</span>
              </Link>
            </div>
            <span className="section-kicker">Join the community</span>
            <h1 className="font-display text-3xl font-bold text-base-content">Create your account</h1>
            <p className="mt-3 text-sm leading-6 text-base-content/70">
              Fill in your details to get started with HelpingHands.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Full name</label>
                <div className="relative">
                  <User size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="input input-bordered w-full pl-11"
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input input-bordered w-full pl-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Photo URL</label>
                <div className="relative">
                  <ImageIcon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="url"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    placeholder="https://example.com/your-photo.jpg"
                    className="input input-bordered w-full pl-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-base-content/80">Password</label>
                <div className="relative">
                  <Lock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="input input-bordered w-full pl-11 pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="mt-2 text-xs leading-5 text-base-content/55">
                  Must be at least 6 characters and include an uppercase and a lowercase letter.
                </p>
              </div>

              <button type="submit" disabled={loading} className="btn btn-brand w-full">
                {loading ? <span className="loading loading-spinner loading-sm"></span> : null}
                {loading ? "Creating account..." : "Register"}
              </button>
            </form>

            <div className="divider my-6 text-sm text-base-content/50">OR</div>

            <button
              onClick={handleGoogle}
              disabled={googleLoading}
              className="btn btn-outline w-full gap-3"
            >
              {googleLoading ? <span className="loading loading-spinner loading-sm"></span> : <GoogleIcon />}
              Continue with Google
            </button>

            <p className="mt-8 text-center text-sm text-base-content/70">
              Already have an account?{" "}
              <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-[#1f7a5a] hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><span className="loading loading-spinner loading-lg text-[#1f7a5a]"></span></div>}>
      <RegisterInner />
    </Suspense>
  );
}

