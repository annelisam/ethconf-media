"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Photo } from "@/lib/content";

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<Photo | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <figure key={photo.src} className={`span-${photo.span}`}>
            <button type="button" className="gallery-button" onClick={() => setActive(photo)}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes={photo.span === "12" ? "100vw" : "(max-width: 720px) 100vw, 50vw"}
              />
              <span className="sr-only">Expand photograph</span>
            </button>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby={titleId}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActive(null);
        }}
      >
        {active ? (
          <>
            <img src={active.src} alt={active.alt} />
            <div className="lightbox-bar">
              <p id={titleId}>{active.caption}</p>
              <button type="button" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
