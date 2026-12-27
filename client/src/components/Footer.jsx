import Link from "next/link";
import { Leaf, Mail, MapPin, Phone, Facebook, Instagram, Github } from "lucide-react";

function XIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#132a22] text-gray-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {/* Brand */}
        <div>
          <Link href="/" className="mb-4 inline-flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f7a5a] text-white">
              <Leaf size={22} />
            </span>
            <span className="font-display text-2xl font-bold text-white">
              HelpingHands
            </span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-gray-300">
            Bringing communities together through meaningful social service
            events. Create, join, and track initiatives that make a real
            difference in your neighborhood.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-[#1f7a5a] hover:text-white"
            >
              <Facebook size={17} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-[#1f7a5a] hover:text-white"
            >
              <XIcon size={16} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-[#1f7a5a] hover:text-white"
            >
              <Instagram size={17} />
            </a>
            <a
              href="https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-[#1f7a5a] hover:text-white"
            >
              <Github size={17} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/" className="text-gray-300 transition hover:text-[#6dd3a8]">Home</Link></li>
            <li><Link href="/events" className="text-gray-300 transition hover:text-[#6dd3a8]">Upcoming Events</Link></li>
            <li><Link href="/create-event" className="text-gray-300 transition hover:text-[#6dd3a8]">Create Event</Link></li>
            <li><Link href="/manage-events" className="text-gray-300 transition hover:text-[#6dd3a8]">Manage Events</Link></li>
            <li><Link href="/joined-events" className="text-gray-300 transition hover:text-[#6dd3a8]">Joined Events</Link></li>
          </ul>
        </div>

        {/* Event Types */}
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Event Categories</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#6dd3a8]"></span>Cleanup Drives</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#6dd3a8]"></span>Tree Plantation</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#6dd3a8]"></span>Donation Campaigns</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#6dd3a8]"></span>Community Health</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#6dd3a8]"></span>Education Support</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-4 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#6dd3a8]" />
              <span>Mirpur 10, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-[#6dd3a8]" />
              <a href="mailto:support@helpinghands.org" className="hover:text-[#6dd3a8]">
                support@helpinghands.org
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-[#6dd3a8]" />
              <span>+880 1700-000000</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-gray-400 sm:flex-row lg:px-6">
          <p>© {new Date().getFullYear()} HelpingHands. All rights reserved.</p>
          <p className="text-center">
            Built for the community, by the community.
          </p>
        </div>
      </div>
    </footer>
  );
}
