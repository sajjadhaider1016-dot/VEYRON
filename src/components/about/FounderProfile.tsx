import Image from "next/image";
import { founder } from "@/content/founder";
import { Mark } from "@/components/brand/Logo";

/**
 * Founder profile. Shows verified details from src/content/founder.ts when
 * provided; otherwise a neutral founder-led statement with no personal claims.
 */
export function FounderProfile() {
  const hasProfile = !!founder.name;
  return (
    <div className="grid gap-10 overflow-hidden rounded-2xl border hairline bg-ink-2/60 p-8 md:grid-cols-12 md:p-12">
      <div className="md:col-span-4">
        <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border hairline bg-ink">
          {hasProfile && founder.photo ? (
            <Image src={founder.photo} alt={`Portrait of ${founder.name}`} fill sizes="(min-width: 768px) 20rem, 80vw" className="object-cover" />
          ) : (
            <div className="grid-bg flex h-full w-full items-center justify-center">
              <Mark className="h-16 w-16 opacity-80" />
            </div>
          )}
        </div>
      </div>
      <div className="md:col-span-8">
        <p className="eyebrow text-cyan">{founder.role}</p>
        {hasProfile ? (
          <>
            <h3 className="mt-4 text-3xl font-medium tracking-tight text-fg">{founder.name}</h3>
            {founder.location && <p className="mt-1 text-muted">{founder.location}</p>}
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              {founder.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {founder.links.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-4 text-sm">
                {founder.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4 hover:text-cyan">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <h3 className="mt-4 text-3xl font-medium tracking-tight text-fg">Founder-led, by design.</h3>
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                VYRON is led by its founder, who is directly responsible for the engineering decisions behind every system we deliver.
                Working with VYRON means working with the person accountable for the result, not a chain of account managers.
              </p>
              <p>
                As the company grows, that principle stays: a small number of engagements at a time, each one given full attention, with
                honest advice about what AI can and cannot do.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
