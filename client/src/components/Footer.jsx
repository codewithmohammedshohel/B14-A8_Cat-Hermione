import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.916 3.777-3.916 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.776-1.63 1.572v1.886h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.2-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
    </svg>
  );
}

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.754-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.816 0 .273.18.59.688.49C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2z" />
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
              <FacebookIcon size={17} />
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
              <InstagramIcon size={17} />
            </a>
            <a
              href="https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-[#1f7a5a] hover:text-white"
            >
              <GithubIcon size={17} />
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
