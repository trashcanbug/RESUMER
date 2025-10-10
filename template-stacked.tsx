import type React from "react"
import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList } from "./shared"

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-4 mb-1 text-xs font-semibold uppercase tracking-wider"
      style={{ color: "var(--accent-color, var(--color-primary))" }}
    >
      {children}
    </h3>
  )
}

export function TemplateStacked({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <h1 className="text-2xl font-semibold">{data.name}</h1>
      <p className="text-xs text-muted-foreground">{data.title}</p>

      {data.summary && data.showSections?.summary !== false && (
        <>
          <Label>Summary</Label>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <Label>Experience</Label>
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

      {data.showSections?.projects !== false && (data.projects?.length || 0) > 0 && (
        <>
          <Label>Projects</Label>
          <div className="space-y-2">
            {data.projects!.map((p, i) => (
              <div key={i}>
                <div className="font-medium">{p.name}</div>
                {p.link && (
                  <a className="underline text-xs" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.link}
                  </a>
                )}
                {p.tech && <div className="text-xs text-muted-foreground">{p.tech}</div>}
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
