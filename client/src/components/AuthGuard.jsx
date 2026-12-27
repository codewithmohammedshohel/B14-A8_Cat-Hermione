"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export default function AuthGuard({ children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isPending && !session?.user) {
      const next = encodeURIComponent(pathname || "/");
      router.replace(`/login?next=${next}`);
    }
  }, [isPending, session, router, pathname]);

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-[#1f7a5a]"></span>
          <p className="mt-4 text-sm text-base-content/60">Checking your session...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-[#1f7a5a]"></span>
          <p className="mt-4 text-sm text-base-content/60">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return children;
}
