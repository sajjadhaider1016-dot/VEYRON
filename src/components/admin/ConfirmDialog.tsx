"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { btn } from "./ui";

/**
 * Two-step destructive action. Opens a modal <dialog> that explains what will
 * happen and requires typing a confirmation word before the action runs.
 */
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmWord = "DELETE",
  action,
  hidden,
}: {
  trigger: string;
  title: string;
  description: ReactNode;
  confirmWord?: string;
  action: (formData: FormData) => void | Promise<void>;
  hidden?: Record<string, string>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState("");
  const id = useId();
  return (
    <>
      <button type="button" className={btn.secondary + " text-danger-ink"} onClick={() => ref.current?.showModal()}>
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={`${id}-t`}
        className="m-auto w-[min(92vw,28rem)] rounded-lg bg-white p-0 text-graphite shadow-2xl backdrop:bg-ink-900/60"
        onClose={() => setTyped("")}
      >
        <form action={action} className="space-y-4 p-6">
          {hidden ? Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />) : null}
          <h2 id={`${id}-t`} className="text-[1.15rem] font-medium">
            {title}
          </h2>
          <div className="text-[0.9rem] text-graphite-muted">{description}</div>
          <div>
            <label htmlFor={`${id}-c`} className="mb-1.5 block text-[0.85rem]">
              Type <strong className="font-mono">{confirmWord}</strong> to confirm
            </label>
            <input
              id={`${id}-c`}
              name="confirm"
              autoComplete="off"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="block w-full rounded-md border border-graphite/20 px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className={btn.secondary} onClick={() => ref.current?.close()}>
              Cancel
            </button>
            <button type="submit" className={btn.danger} disabled={typed !== confirmWord}>
              {trigger}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
