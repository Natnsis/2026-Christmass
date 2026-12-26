"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GroupView } from "@/lib/exchange-types";

const POLL_MS = 3000;

/** Keeps a group up to date, and tells the time by the server's clock. */
export function useGroup(id: string, initial: GroupView | null) {
  const [view, setView] = useState(initial);
  const [now, setNow] = useState(initial?.now ?? 0);
  const latest = useRef(0);
  const clock = useRef({ server: initial?.now ?? 0, local: 0 });

  const refresh = useCallback(async () => {
    const request = ++latest.current;
    try {
      const response = await fetch(`/api/exchange/${id}`, { cache: "no-store" });
      if (!response.ok && response.status !== 404) return;
      const next: GroupView | null = response.ok ? await response.json() : null;
      if (request !== latest.current) return; // A newer request has taken over.
      if (next) {
        clock.current = { server: next.now, local: performance.now() };
        setNow(next.now);
      }
      setView(next);
    } catch {
      // Offline. Keep what's on screen and try again on the next poll.
    }
  }, [id]);

  // Someone with an open box who isn't the owner has nothing left to wait for.
  const live = view !== null && (view.match === null || view.me.isOwner);
  useEffect(() => {
    if (!live) return;
    const poll = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const timer = setInterval(poll, POLL_MS);
    document.addEventListener("visibilitychange", poll);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [live, refresh]);

  const counting = view !== null && view.revealAt !== null && now < view.revealAt;
  useEffect(() => {
    if (!counting) return;
    if (clock.current.local === 0) clock.current.local = performance.now();
    const timer = setInterval(() => {
      setNow(clock.current.server + performance.now() - clock.current.local);
    }, 200);
    return () => clearInterval(timer);
  }, [counting]);

  const secondsLeft = counting ? Math.ceil((view.revealAt! - now) / 1000) : 0;
  return { view, refresh, secondsLeft };
}
