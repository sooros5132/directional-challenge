"use client";

import { PropsWithChildren, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSessionStore } from "@/src/entities/session/model/session.store";

export function AuthGuard({ children }: PropsWithChildren) {
  const [isHydrated, setIsHydrated] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isHydrated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsHydrated(true);
    }
  }, [isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      if (pathname.startsWith("/posts") && !isAuthenticated) {
        return router.replace("/login");
      }
    }
  }, [isHydrated, isAuthenticated, pathname, router]);

  if (pathname.startsWith("/posts") && (!isAuthenticated || !isHydrated)) {
    return null;
  }

  return <>{children}</>;
}
