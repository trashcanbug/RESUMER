import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateCard({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <div className="text-xs text-muted-foreground">{data.title}</div>
      </header>

      {data.summary && data.showSections?.summary !== false && (
        <div className="rounded-md border p-3 mb-3">
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </div>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <div className="rounded-md border p-3 mb-3">
          <SectionTitle>Experience</SectionTitle>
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
        </div>
      )}

      {data.showSections?.projects !== false && (data.projects?.length || 0) > 0 && (
        <div className="rounded-md border p-3 mb-3">
          <SectionTitle>Projects</SectionTitle>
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
        </div>
      )}

      {data.showSections?.education !== false && (data.education?.length || 0) > 0 && (
        <div className="rounded-md border p-3">
          <SectionTitle>Education</SectionTitle>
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
        </div>
      )}
    </article>
  )
}
