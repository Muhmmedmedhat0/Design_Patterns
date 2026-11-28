import { useSyncExternalStore } from 'react'

export default function ConnectionStatus() {
  const isOnline = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  )

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-[0_6px_18px_rgba(30,90,72,0.08)] transition-colors duration-300 ${
        isOnline
          ? 'border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--sea-ink)]'
          : 'border-[rgba(196,71,71,0.28)] bg-[rgba(196,71,71,0.08)] text-[var(--sea-ink)]'
      }`}
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {isOnline && (
          <span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-[var(--palm)] opacity-60" />
        )}
        <span
          className={`relative inline-flex size-2.5 rounded-full ${
            isOnline ? 'bg-[var(--palm)]' : 'bg-[#c44747]'
          }`}
        />
      </span>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
    </div>
  )
}

// Subscribe to online/offline events
function subscribe(callback: () => void) {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)

  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}

// Get the current online status
function getSnapshot() {
  return navigator.onLine
}

// Get the server snapshot (always online on the server)
function getServerSnapshot() {
  return true
}
