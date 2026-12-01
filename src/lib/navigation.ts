import { useSyncExternalStore } from "react";

let routeFocusPath = "";

function subscribe(callback: () => void) {
  const onPopState = () => {
    routeFocusPath = window.location.pathname;
    callback();
  };
  window.addEventListener("popstate", onPopState);
  return () => window.removeEventListener("popstate", onPopState);
}

function getSnapshot() {
  return window.location.pathname;
}

export function usePathname(): string {
  return useSyncExternalStore(subscribe, getSnapshot, () => "/");
}

export function shouldRestoreRouteFocus(pathname: string): boolean {
  return routeFocusPath === pathname;
}

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.hash) return;
  routeFocusPath = new URL(to, window.location.origin).pathname;
  window.history.pushState(null, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, left: 0 });
}
