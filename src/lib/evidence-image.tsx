"use client";

import { useRef } from "react";

export function EvidenceImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className="evidence">
      <button
        type="button"
        className="evidence-open"
        aria-label={`Enlarge image: ${alt}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="case-shot" src={src} alt={alt} loading="lazy" />
      </button>
      <figcaption>{caption}</figcaption>
      <dialog
        ref={dialogRef}
        className="evidence-dialog"
        aria-label={alt}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        <p>{caption}</p>
        <form method="dialog">
          <button type="submit" aria-label="Close image popup">
            Close
          </button>
        </form>
      </dialog>
    </figure>
  );
}
