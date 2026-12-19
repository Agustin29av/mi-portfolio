// src/lib/useLocalTime.ts
import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Buenos_Aires',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** Hora actual en Argentina, como "21:34". Se actualiza sola. */
export function useLocalTime() {
  return useSyncExternalStore(subscribe, () => format.format(new Date()));
}
