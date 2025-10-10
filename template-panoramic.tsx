import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplatePanoramic({ data }: { data: ResumeData }) {
  return (
    <article className="p-0">
      <div className="px-6 py-5 border-b" style={{ borderColor: "var(--accent-color, var(--color-primary))" }}>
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
      </div>
      <div className="p-6">
        {data.summary && data.showSections?.summary !== false && (
          <>
            <SectionTitle>Summary</SectionTitle>
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </>
        )}
        {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
          <>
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
          </>
        )}
      </div>
    </article>
  )
}
