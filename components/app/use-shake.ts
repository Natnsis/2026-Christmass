"use client";

import { useEffect, useSyncExternalStore } from "react";

const noChanges = () => () => {};

/** iPhones ask for permission first, so there the box opens by tap only. */
const canShake = () =>
  typeof DeviceMotionEvent !== "undefined" &&
  !("requestPermission" in DeviceMotionEvent) &&
  window.matchMedia("(pointer: coarse)").matches;

export function useShake(onShake: () => void): boolean {
  const supported = useSyncExternalStore(noChanges, canShake, () => false);

  useEffect(() => {
    if (!supported) return;
    const listen = (e: DeviceMotionEvent) => {
      const a = e.acceleration;
      if (a && Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0) > 14) onShake();
    };
    window.addEventListener("devicemotion", listen);
    return () => window.removeEventListener("devicemotion", listen);
  }, [supported, onShake]);

  return supported;
}
