import { useCallback, useEffect, useRef, useState } from "react";
import { ToastContext } from "./ToastContext.js";
import Icon from "../Icon.jsx";

const duration = 5000;

/**
 * Shares one success toast for the whole app. The toast stays across route changes,
 * pauses while hovered or focused and closes by itself after five seconds.
 * @param {object} props Component props.
 * @param {import('react').ReactNode} props.children App content.
 * @returns {import('react').ReactNode}
 */
export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [paused, setPaused] = useState(false);
  const nextId = useRef(0);

  /**
   * Shows a success message, replacing any toast already on screen.
   * @param {string} message Text to show.
   * @returns {void}
   */
  const showToast = useCallback((message) => {
    nextId.current += 1;
    setToast({ id: nextId.current, message });
  }, []);

  useEffect(() => {
    if (!toast || paused) return;
    const timer = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(timer);
  }, [toast, paused]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-4 top-4 z-50 flex justify-center sm:inset-x-auto sm:right-6 sm:top-6"
      >
        {toast && (
          <div
            key={toast.id}
            className="toast pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-l-4 border-border border-l-success bg-surface py-2 pl-4 pr-2 text-text shadow-lg"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success text-surface">
              <Icon name="check" className="size-4" />
            </span>
            <p className="flex-1 text-small font-semibold">{toast.message}</p>
            <button
              type="button"
              aria-label="Dismiss message"
              title="Dismiss message"
              onClick={() => {
                setToast(null);
                setPaused(false);
              }}
              className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-tint hover:text-text"
            >
              <Icon name="close" className="size-4" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
