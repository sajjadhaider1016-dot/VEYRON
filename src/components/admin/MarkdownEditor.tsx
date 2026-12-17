"use client";

import { useId, useState } from "react";
import { Markdown } from "@/components/ui/Markdown";
import { FieldError } from "./ActionForm";
import { inputCls } from "./ui";
import { cn } from "@/lib/utils";

/** Markdown body with a live preview that uses the same safe renderer as the public site. */
export function MarkdownEditor({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const id = useId();
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-[0.85rem] font-medium">
          Body <span className="font-normal text-graphite-muted">Markdown. Raw HTML is not rendered.</span>
        </label>
        <div role="tablist" aria-label="Editor mode" className="flex rounded-md border border-graphite/15 p-0.5 text-[0.82rem]">
          {(["write", "preview"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn("rounded px-3 py-1 capitalize", tab === t ? "bg-graphite text-paper" : "text-graphite-muted")}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={24}
        className={cn(inputCls, "font-mono text-[0.85rem] leading-relaxed", tab !== "write" && "sr-only")}
      />
      {tab === "preview" ? (
        <div className="on-light max-h-[40rem] overflow-auto rounded-md border border-graphite/15 bg-paper p-6">
          {value.trim() ? <Markdown source={value} /> : <p className="text-graphite-muted">Nothing to preview yet.</p>}
        </div>
      ) : null}
      <FieldError name={name} />
    </div>
  );
}
