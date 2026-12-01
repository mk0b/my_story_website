"use client";

import { useRef } from "react";
import { Image as ImageIcon, X } from "lucide-react";

/**
 * Small "View" trigger that opens an image in a native <dialog> lightbox.
 * The native dialog gives focus trapping, Esc-to-close and an accessible modal for free.
 */
export default function ImageLightbox({
  src,
  alt,
  label,
  triggerLabel = "View",
}: {
  src: string;
  alt: string;
  /** Accessible name for the trigger, e.g. "View Hackweek award". */
  label: string;
  triggerLabel?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={label}
        className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-plum/40 hover:text-plum"
      >
        <ImageIcon className="size-3" aria-hidden />
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        // Clicking the backdrop (the dialog element itself, outside the figure) closes it.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto w-[min(92vw,960px)] max-w-none rounded-2xl bg-transparent p-0 backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
      >
        <figure className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={960}
            height={540}
            loading="lazy"
            className="block h-auto w-full rounded-2xl shadow-2xl"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close image"
            autoFocus
            className="absolute right-3 top-3 rounded-full bg-surface/90 p-1.5 text-ink shadow transition-colors hover:bg-surface"
          >
            <X className="size-4" aria-hidden />
          </button>
        </figure>
      </dialog>
    </>
  );
}
