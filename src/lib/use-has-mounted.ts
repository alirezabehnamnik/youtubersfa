import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

// Hydration-safe mount detection. Using useSyncExternalStore instead of a
// useEffect+setState pair avoids the extra client-only render pass that
// pattern causes (react-hooks/set-state-in-effect).
export function useHasMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
