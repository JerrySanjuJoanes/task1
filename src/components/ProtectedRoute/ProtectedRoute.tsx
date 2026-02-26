"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const PUBLIC_ROUTES = ["/login"];

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthed, setIsAuthed] = useState(false);

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token && !isPublicRoute) {
      router.replace("/login");
    } else {
      setIsAuthed(true);
    }
  }, [router, pathname, isPublicRoute]);

  if (isPublicRoute) return <>{children}</>;

  if (!isAuthed) return null;

  return <>{children}</>;
};