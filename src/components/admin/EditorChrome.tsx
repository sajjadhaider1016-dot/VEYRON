import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { deleteContent } from "@/app/admin/(panel)/content-actions";
import { ConfirmDialog } from "./ConfirmDialog";
import { Notice, PageHeader } from "./ui";

/** Header for content editors: back link, title, created notice and delete. */
export function EditorChrome({
  kind,
  id,
  back,
  backLabel,
  title,
  created,
  label,
}: {
  kind: "projects" | "products" | "articles";
  id: string | null;
  back: string;
  backLabel: string;
  title: string;
  created: boolean;
  label: string;
}) {
  return (
    <>
      <Link href={back} className="inline-flex items-center gap-1.5 text-[0.88rem] text-graphite-muted hover:text-graphite">
        <ArrowLeft aria-hidden="true" className="size-4" /> {backLabel}
      </Link>
      <PageHeader
        title={title}
        actions={
          id ? (
            <ConfirmDialog
              trigger="Delete"
              title={`Delete this ${label}?`}
              description={<p>It will be removed from the website and the database. This cannot be undone. To hide it instead, set it to Draft.</p>}
              action={deleteContent}
              hidden={{ id, kind }}
            />
          ) : null
        }
      />
      {created ? <Notice tone="success">Created. You can keep editing below.</Notice> : null}
    </>
  );
}
