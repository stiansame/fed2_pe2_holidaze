import { messages } from "../../constants/messages.js";
import { useId, useRef } from "react";
import useSubmit from "../../hooks/useSubmit.js";
import { useNavigate } from "react-router-dom";
import { useToast } from "../toast/ToastContext.js";
import { useAuth } from "../../auth/AuthContext.js";
import { deleteVenue } from "../../api/venues.js";
import Icon from "../Icon.jsx";

/**
 * Confirms venue deletion, prevents duplicate submission and reports the outcome.
 * @param {object} props Component props.
 * @param {object} props.venue Venue data.
 * @param {Function} [props.onDeleted] Receives the deleted venue ID; otherwise returns to My venues.
 * @returns {import('react').ReactNode}
 */
export default function DeleteVenue({ venue, onDeleted }) {
  const { user, request } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();
  const dialog = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  const {
    run: remove,
    pending,
    error,
    setError,
    busy,
  } = useSubmit(deleteConfirmed);

  /**
   * Deletes the confirmed venue once and reports success or an uncertain outcome.
   * @returns {Promise<void>}
   */
  async function deleteConfirmed() {
    try {
      await deleteVenue(request, venue.id, user.name);
      if (!dialog.current) return;
      dialog.current.close();
      showToast(messages.venueDeleted);
      if (onDeleted) onDeleted(venue.id);
      else navigate("/manager/venues", { replace: true });
    } catch (error) {
      throw new Error(messages.deletionUnclear(error.message), {
        cause: error,
      });
    }
  }

  if (!user?.venueManager) return null;
  return (
    <>
      <button
        type="button"
        aria-label={`Delete venue: ${venue.name}`}
        onClick={() => {
          setError("");
          dialog.current.showModal();
        }}
        className="edit-menu-item edit-menu-danger"
      >
        <Icon name="trash" />
        Delete venue
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onCancel={(event) => {
          if (busy.current) event.preventDefault();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg space-y-4 rounded-xl border border-border bg-surface p-5 text-text backdrop:bg-black/60 sm:p-6"
      >
        <h2 id={titleId} className="text-h3 font-bold">
          Delete venue?
        </h2>
        <p id={descriptionId} className="wrap-anywhere">
          {messages.confirmVenueDeletion(venue.name?.trim() || "Unnamed stay")}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            autoFocus
            disabled={pending}
            onClick={() => dialog.current.close()}
            className="navigation-link"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => remove()}
            className="h-11 rounded-lg bg-danger px-4 font-semibold text-surface disabled:opacity-60"
          >
            {pending ? "Deleting…" : "Confirm deletion"}
          </button>
        </div>
        {error && (
          <p role="alert" className="whitespace-pre-line text-danger">
            {error}
          </p>
        )}
      </dialog>
    </>
  );
}
