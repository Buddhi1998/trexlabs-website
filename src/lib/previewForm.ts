// No longer used: the quote form now sends through src/lib/quote.ts. Safe to delete.
import type { FormEvent } from "react";

/**
 * The forms are not connected to a backend yet. Until they are, a submit only shows a note.
 * To connect one, replace this with a fetch() to your form endpoint (Formspree, Netlify Forms, your API, etc.).
 */
export function onPreviewSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const note = e.currentTarget.querySelector(".form-note");
  if (note) note.textContent = "This is a preview, so the form isn’t connected yet. Nothing was sent.";
}
