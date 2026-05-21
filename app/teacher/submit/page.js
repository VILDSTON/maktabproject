"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TeacherSubmitRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/teacher/feedback");
  }, [router]);

  return null;
}
