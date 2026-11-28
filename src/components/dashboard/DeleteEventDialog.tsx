"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Trash2, X } from "lucide-react";
import { EventInvitation } from "@/lib/types";

const CONFIRM_WORD = "ELIMINAR";

interface Props {
  event: EventInvitation;
  guestCount: number;
  onDeleted: () => void;
  onClose: () => void;
}

/** Permanent delete, guarded by typing a confirmation word. */
export default function DeleteEventDialog({ event, guestCount, onDeleted, onClose }: Props) {
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const ready = typed.trim().toUpperCase() === CONFIRM_WORD;
  const name = event.title.trim() || "Nueva invitación (sin título)";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !deleting && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, deleting]);

  const confirmDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || deleting) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/events?id=${encodeURIComponent(event.id)}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "No se pudo eliminar el evento.");
      }
      onDeleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo eliminar el evento.");
      setDeleting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
      onClick={() => !deleting && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-event-title"
    >
      <form
        onSubmit={confirmDelete}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl space-y-5"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={deleting}
          className="absolute top-4 right-4 p-1 rounded-lg text-stone-400 hover:text-stone-700"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 pr-6">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
            <Trash2 className="w-5 h-5 text-rose-700" />
          </div>
          <h2 id="delete-event-title" className="font-serif text-2xl text-stone-900">
            ¿Eliminar este evento?
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Se borrará <strong>{name}</strong>
            {guestCount > 0 && (
              <>
                {" "}junto con sus <strong>{guestCount} {guestCount === 1 ? "invitado" : "invitados"}</strong>,
                sus confirmaciones y mensajes
              </>
            )}
            . El enlace de la invitación dejará de funcionar. <strong>No se puede deshacer.</strong>
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="delete-confirm" className="block text-xs text-stone-600">
            Escribe <span className="font-mono font-semibold text-stone-900">{CONFIRM_WORD}</span> para confirmar
          </label>
          <input
            id="delete-confirm"
            autoFocus
            autoComplete="off"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={CONFIRM_WORD}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-mono placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
        </div>

        {error && <p className="text-sm text-rose-700">{error}</p>}

        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="px-4 py-2.5 rounded-xl border border-stone-200 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!ready || deleting}
            className="px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {deleting ? "Eliminando..." : "Eliminar para siempre"}
          </button>
        </div>
      </form>
    </div>,
    document.body
  );
}
