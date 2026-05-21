"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { ROLES } from "@/lib/data";

const roleRoutes = {
  [ROLES.SUPER_ADMIN]: "/super-admin/schools",
  [ROLES.ADMIN]: "/admin/teachers",
  [ROLES.TEACHER]: "/teacher",
};

export default function HomePage() {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (user?.role) {
      router.replace(roleRoutes[user.role] || "/login");
    } else {
      router.replace("/login");
    }
  }, [user, ready, router]);

  return (
    <div className="page-bg flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent dark:border-primary-400" />
    </div>
  );
}
