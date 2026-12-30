"use client";

import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState } from "react";
import { film } from "@/content/film";

const email = film.links.contactEmail;

export function ContactButton({
  className,
  label = email,
  onDismiss,
}: {
  className: string;
  label?: string;
  onDismiss?: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  const title = useId();
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address above to copy it manually.");
    }
  }
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className + " cursor-pointer"}
        onClick={() => {
          setStatus("");
          setOpen(true);
        }}
      >
        {label}
      </button>
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={title}
            onClose={() => {
              setOpen(false);
              onDismiss?.();
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) dialog.current?.close();
            }}
            className="bg-ink text-bone m-auto w-[min(30rem,92vw)] border border-white/25 text-center font-normal tracking-normal normal-case shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm motion-safe:transition-opacity motion-safe:duration-200 starting:opacity-0"
          >
            <div className="relative px-4 py-10 sm:px-8">
              <button
                type="button"
                aria-label="Close contact"
                onClick={() => dialog.current?.close()}
                className="text-haze hover:text-pink absolute top-1 right-1 grid size-11 cursor-pointer place-items-center"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 2L16 16M16 2L2 16" />
                </svg>
              </button>
              <h2 id={title} className="caps text-pink text-xs">
                Contact
              </h2>
              <p className="font-body mt-4 mb-6 text-[clamp(1.25rem,6vw,1.9rem)] leading-tight select-all">
                {email}
              </p>
              <div className="font-ui text-pink flex flex-wrap items-center justify-center gap-x-2 text-[clamp(.6rem,2.65vw,.72rem)] font-medium tracking-widest uppercase sm:gap-x-4">
                <button
                  type="button"
                  className="cursor-pointer py-3 uppercase hover:text-white"
                  onClick={copy}
                >
                  {status === "Copied!" ? "Copied!" : "Copy email"}
                </button>
                <span aria-hidden="true" className="text-haze">
                  /
                </span>
                <a
                  className="py-3 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                >
                  Open Gmail
                </a>
                <span aria-hidden="true" className="text-haze">
                  /
                </span>
                <a className="py-3 hover:text-white" href={`mailto:${email}`}>
                  Email app
                </a>
              </div>
              <p
                role="status"
                className={status === "Copied!" ? "sr-only" : "font-ui text-sm"}
              >
                {status}
              </p>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
