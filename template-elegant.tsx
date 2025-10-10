import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateElegant({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold tracking-tight">{data.name}</h1>
        <p className="text-xs text-muted-foreground">{data.title}</p>
      </header>

      {data.summary && data.showSections?.summary !== false && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-4">
            {data.experience!.map((e, i) => (
              <div key={i} className="rounded-md border border-border p-3">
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
          <SectionTitle>Skills</SectionTitle>
          <p className="text-sm">{data.skills!.join(" • ")}</p>
        </>
      )}

      {data.showSections?.projects !== false && (data.projects?.length || 0) > 0 && (
        <>
          <SectionTitle>Projects</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {data.projects!.map((p, i) => (
              <div key={i} className="rounded-md border p-3">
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
          <SectionTitle>Education</SectionTitle>
          <div className="space-y-2">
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
