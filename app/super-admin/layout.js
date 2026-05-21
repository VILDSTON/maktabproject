"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { ROLES } from "@/lib/data";

export default function SuperAdminLayout({ children }) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user || user.role !== ROLES.SUPER_ADMIN) {
      router.replace("/login");
    }
  }, [user, ready, router]);

  if (!ready || !user || user.role !== ROLES.SUPER_ADMIN) {
    return (
      <div className="page-bg flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent dark:border-primary-400" />
      </div>
    );
  }

  return <>{children}</>;
}
