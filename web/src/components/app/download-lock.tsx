"use client";

import { useEffect, useState, type ReactNode } from "react";
import { UpgradeDialog } from "@/components/app/tools/upgrade-dialog";
import { designQuery, savedDesign } from "@/lib/resume-design-storage";

/**
 * Premium downloads (lib/download-gate.ts) from the browser's side: whether this
 * account needs a plan for other templates and Word. Asked once per page load;
 * the server checks again on every download, so this only decides what to show.
 */
let lockPromise: Promise<boolean> | null = null;

function fetchLock(): Promise<boolean> {
  lockPromise ??= fetch("/api/downloads/access", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : { locked: false }))
    .then((j: { locked?: unknown }) => j.locked === true)
    .catch(() => false);
  return lockPromise;
}

export function useDownloadLock(): boolean {
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    let alive = true;
    void fetchLock().then((v) => alive && setLocked(v));
    return () => {
      alive = false;
    };
  }, []);
  return locked;
}

/** The plan picker for a locked download. */
export function DownloadUpgradeDialog({ open, onClose, location }: { open: boolean; onClose: () => void; location: string }) {
  return <UpgradeDialog open={open} onClose={onClose} kind="download" location={location} />;
}

/** "Word" download link that opens the plan picker instead while premium downloads are locked. */
export function WordDownloadLink({
  resumeId,
  className,
  location,
  onClick,
  query,
  children,
}: {
  resumeId: string;
  className: string;
  location: string;
  onClick?: () => void;
  /** Extra query string (template and accent) so the Word file matches the chosen design. */
  query?: string;
  children: ReactNode;
}) {
  const locked = useDownloadLock();
  const [open, setOpen] = useState(false);
  return (
    <>
      <a
        href={`/api/resumes/${resumeId}/docx${query ? `?${query}` : ""}`}
        download
        onClick={(e) => {
          onClick?.();
          // Outside the editor, use the design last picked there (localStorage, read at click time).
          if (query === undefined) {
            const d = savedDesign(resumeId);
            e.currentTarget.href = `/api/resumes/${resumeId}/docx?${designQuery(d.template, d.accent)}`;
          }
          if (!locked) return;
          e.preventDefault();
          setOpen(true);
        }}
        className={className}
      >
        {children}
      </a>
      {locked ? <DownloadUpgradeDialog open={open} onClose={() => setOpen(false)} location={location} /> : null}
    </>
  );
}
