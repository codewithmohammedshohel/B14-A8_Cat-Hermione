"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, LogOut, Leaf, CalendarPlus, ClipboardList, HeartHandshake, User } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";
import toast from "react-hot-toast";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user;

  const handleLogout = async () => {
    await signOut();
    // clear cached jwt tokens
    if (typeof window !== "undefined") {
      Object.keys(sessionStorage)
        .filter((k) => k.startsWith("hh_jwt_"))
        .forEach((k) => sessionStorage.removeItem(k));
    }
    toast.success("Logged out successfully");
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  };

  const avatarSrc =
    user?.image || user?.photoURL || "https://i.ibb.co.com/7Jz7LqX/user-placeholder.png";

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-200 bg-base-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f7a5a] text-white">
            <Leaf size={22} />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-xl font-bold text-brand">
              HelpingHands
            </span>
            <span className="hidden text-[11px] tracking-wide text-base-content/60 sm:block">
              Community Events
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-[#1f7a5a]/10 text-[#1f7a5a]"
                  : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />

          {isPending ? (
            <span className="loading loading-spinner loading-sm text-[#1f7a5a]"></span>
          ) : user ? (
            <div className="flex items-center gap-2">
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="tooltip tooltip-bottom avatar cursor-pointer"
                  data-tip={user.name || "User"}
                >
                  <div className="w-10 rounded-full ring-2 ring-[#1f7a5a]/30 ring-offset-2 ring-offset-base-100">
                    <img
                      src={avatarSrc}
                      alt={user.name || "Profile"}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-[1] mt-3 w-56 rounded-xl border border-base-200 bg-base-100 p-2 shadow-lg"
                >
                  <li className="menu-title px-3 py-2">
                    <span className="text-xs text-base-content/50">Signed in as</span>
                    <span className="block truncate text-sm font-semibold text-base-content">
                      {user.name || "User"}
                    </span>
                  </li>
                  <div className="divider my-0"></div>
                  <li>
                    <Link href="/profile" className="gap-2">
                      <User size={16} className="text-[#1f7a5a]" />
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <Link href="/create-event" className="gap-2">
                      <CalendarPlus size={16} className="text-[#1f7a5a]" />
                      Create Event
                    </Link>
                  </li>
                  <li>
                    <Link href="/manage-events" className="gap-2">
                      <ClipboardList size={16} className="text-[#1f7a5a]" />
                      Manage Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/joined-events" className="gap-2">
                      <HeartHandshake size={16} className="text-[#1f7a5a]" />
                      Joined Events
                    </Link>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-outline btn-sm gap-2 border-[#1f7a5a] text-[#1f7a5a] hover:bg-[#1f7a5a] hover:text-white"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn btn-brand btn-sm px-5">
              Login
            </Link>
          )}
        </div>

        {/* Mobile right */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="btn btn-ghost btn-circle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-base-200 bg-base-100 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(link.href)
                    ? "bg-[#1f7a5a]/10 text-[#1f7a5a]"
                    : "text-base-content/80"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <>
                <div className="divider my-1"></div>
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="avatar">
                    <div className="w-9 rounded-full ring ring-[#1f7a5a]/30 ring-offset-1">
                      <img src={avatarSrc} alt={user.name || "Profile"} referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{user.name || "User"}</p>
                    <p className="truncate text-xs text-base-content/60">{user.email}</p>
                  </div>
                </div>
                <Link href="/profile" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-base-content/80">
                  My Profile
                </Link>
                <Link href="/create-event" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-base-content/80">
                  Create Event
                </Link>
                <Link href="/manage-events" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-base-content/80">
                  Manage Events
                </Link>
                <Link href="/joined-events" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-base-content/80">
                  Joined Events
                </Link>
              </>
            )}

            <div className="mt-3 flex items-center gap-2 px-1">
              {isPending ? (
                <span className="loading loading-spinner loading-sm text-[#1f7a5a]"></span>
              ) : user ? (
                <button onClick={handleLogout} className="btn btn-outline btn-sm w-full gap-2 border-[#1f7a5a] text-[#1f7a5a]">
                  <LogOut size={16} /> Logout
                </button>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn btn-brand btn-sm w-full">
                  Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
