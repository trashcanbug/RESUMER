import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList } from "./shared"

export function TemplateCaps({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold tracking-tight">{data.name}</h1>
        <p className="text-xs text-muted-foreground">{data.title}</p>
      </header>

      {data.summary && data.showSections?.summary !== false && (
        <>
          <h3
            className="mt-4 mb-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: "var(--accent-color, var(--color-primary))" }}
          >
            Summary
          </h3>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <h3
            className="mt-4 mb-2 text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: "var(--accent-color, var(--color-primary))" }}
          >
            Experience
          </h3>
          <div className="space-y-3">
            {data.experience!.map((e, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between">
                  <div className="font-medium">
                    {e.role} · {e.company}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {e.start} — {e.end}
                  </div>
                </div>
                {e.link && (
                  <a className="underline text-xs" href={e.link} target="_blank" rel="noopener noreferrer">
                    {e.link}
                  </a>
                )}
                <BulletList items={e.bullets || []} />
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
