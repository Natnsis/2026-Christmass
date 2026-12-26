"use client";

import { useState, useTransition } from "react";
import type { FormError } from "@/app/(app)/exchange/actions";
import { useText } from "./i18n";

/** Runs a form's server action, with one place for progress and errors. */
export function useSubmit<R extends { id: string } | { error: FormError }>(onDone: (id: string) => void) {
  const t = useText();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<FormError | "offline" | null>(null);

  const submit = (action: () => Promise<R>) =>
    startTransition(async () => {
      setError(null);
      try {
        const result = await action();
        if ("error" in result) setError(result.error);
        else onDone(result.id);
      } catch {
        setError("offline");
      }
    });

  const message = error === null ? null : error === "offline" ? t.common.offline : t.errors[error];
  return { submit, pending, message };
}
