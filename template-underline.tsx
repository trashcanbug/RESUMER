import type React from "react"
import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList } from "./shared"

function LineTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="mt-4 mb-2 text-sm font-semibold tracking-wide pb-1 border-b"
      style={{
        borderColor: "var(--accent-color, var(--color-primary))",
        color: "var(--accent-color, var(--color-primary))",
      }}
    >
      {children}
    </h2>
  )
}

export function TemplateUnderline({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <div className="text-xs text-muted-foreground flex flex-wrap gap-3">
          <span>{data.title}</span>
          {data.email && (
            <a className="underline" href={`mailto:${data.email}`}>
              {data.email}
            </a>
          )}
          {data.website && (
            <a className="underline" href={data.website} target="_blank" rel="noopener noreferrer">
              {data.website}
            </a>
          )}
        </div>
      </header>

      {data.summary && data.showSections?.summary !== false && (
        <>
          <LineTitle>Summary</LineTitle>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <LineTitle>Experience</LineTitle>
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

      {data.showSections?.skills !== false && (data.skills?.length || 0) > 0 && (
        <>
          <LineTitle>Skills</LineTitle>
          <p className="text-sm">{data.skills!.join(" • ")}</p>
        </>
      )}

      {data.showSections?.projects !== false && (data.projects?.length || 0) > 0 && (
        <>
          <LineTitle>Projects</LineTitle>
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
                <BulletList items={p.bullets || []} />
              </div>
            ))}
          </div>
        </>
      )}

      {data.showSections?.education !== false && (data.education?.length || 0) > 0 && (
        <>
          <LineTitle>Education</LineTitle>
          <div className="space-y-1">
            {data.education!.map((ed, i) => (
              <div key={i} className="text-sm">
                <div className="font-medium">
                  {ed.school} — {ed.degree}
                </div>
                <div className="text-xs text-muted-foreground">{ed.period}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
