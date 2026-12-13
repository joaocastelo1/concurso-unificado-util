"use client";

import { useSearchParams } from "next/navigation";
import { ShortcutsClient } from "@/components/shortcuts/shortcuts-client";

export function ShortcutsFromQuery() {
  const searchParams = useSearchParams();
  const view = searchParams.get("view");
  const initialView =
    view === "flashcards" || view === "quiz" ? view : "atalhos";

  return <ShortcutsClient initialView={initialView} />;
}
