"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "guanacopet:cookies";
const listeners = new Set<() => void>();
let dismissed = false; // respaldo si localStorage está bloqueado

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function isAccepted() {
  try {
    return dismissed || localStorage.getItem(KEY) === "1";
  } catch {
    return dismissed;
  }
}

function accept() {
  dismissed = true;
  try {
    localStorage.setItem(KEY, "1");
  } catch {}
  listeners.forEach((l) => l());
}

export default function CookieBanner() {
  // En el servidor se asume aceptado para no parpadear a quien ya lo cerró.
  const accepted = useSyncExternalStore(subscribe, isAccepted, () => true);
  if (accepted) return null;
  return (
    <div
      data-cookie
      role="region"
      aria-label="Aviso de almacenamiento local"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-white/15 bg-zinc-900 p-3 shadow-2xl"
    >
      <p className="text-xs text-zinc-300">
        Usamos almacenamiento local para tus tokens y preferencias.{" "}
        <Link href="/privacidad" className="underline">Más info</Link>
      </p>
      <button type="button" onClick={accept} className="shrink-0 rounded-full bg-anil px-4 py-2 text-sm font-semibold hover:bg-anil-claro">
        Aceptar
      </button>
    </div>
  );
}
