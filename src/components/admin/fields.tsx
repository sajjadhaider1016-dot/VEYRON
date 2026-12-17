import type { ReactNode } from "react";
import { FieldError } from "./ActionForm";
import { inputCls, Label } from "./ui";
import { cn } from "@/lib/utils";

type Base = { name: string; label: string; hint?: string; className?: string };

export function TextField({ name, label, hint, className, defaultValue, required, maxLength, placeholder, type = "text", list }: Base & { defaultValue?: string | number | null; required?: boolean; maxLength?: number; placeholder?: string; type?: string; list?: string }) {
  return (
    <div className={className}>
      <Label htmlFor={`f-${name}`} hint={hint}>
        {label}
      </Label>
      <input id={`f-${name}`} name={name} type={type} defaultValue={defaultValue ?? ""} required={required} maxLength={maxLength} placeholder={placeholder} list={list} className={inputCls} />
      <FieldError name={name} />
    </div>
  );
}

export function TextArea({ name, label, hint, className, defaultValue, rows = 4, maxLength, mono }: Base & { defaultValue?: string | null; rows?: number; maxLength?: number; mono?: boolean }) {
  return (
    <div className={className}>
      <Label htmlFor={`f-${name}`} hint={hint}>
        {label}
      </Label>
      <textarea id={`f-${name}`} name={name} rows={rows} defaultValue={defaultValue ?? ""} maxLength={maxLength} className={cn(inputCls, mono && "font-mono text-[0.85rem]")} />
      <FieldError name={name} />
    </div>
  );
}

export function SelectField({ name, label, hint, className, defaultValue, options }: Base & { defaultValue?: string; options: readonly { value: string; label: string }[] }) {
  return (
    <div className={className}>
      <Label htmlFor={`f-${name}`} hint={hint}>
        {label}
      </Label>
      <select id={`f-${name}`} name={name} defaultValue={defaultValue} className={inputCls}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <FieldError name={name} />
    </div>
  );
}

export function CheckboxField({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 text-[0.9rem]">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 accent-signal-600" />
      {label}
    </label>
  );
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-graphite/10 bg-white p-5">
      <legend className="px-1 text-[0.85rem] font-medium text-graphite-muted">{title}</legend>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export const publishOptions = [
  { value: "draft", label: "Draft (hidden)" },
  { value: "published", label: "Published" },
] as const;
