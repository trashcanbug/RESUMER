import type { ResumeData } from "@/components/resume-builder/types"
import { SectionTitle } from "./shared"

function Dot() {
  return (
    <span
      className="inline-block w-2 h-2 rounded-full"
      style={{ background: "var(--accent-color, var(--color-primary))" }}
    />
  )
}

export function TemplateTimeline({ data }: { data: ResumeData }) {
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

      {data.showSections?.summary !== false && data.summary && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          <div className="relative pl-6">
            <div
              className="absolute left-1 top-0 bottom-0 w-px"
              style={{
                background:
                  "color-mix(in oklab, var(--accent-color, var(--color-primary)) 40%, var(--color-border) 60%)",
              }}
            />
            <div className="space-y-4">
              {data.experience!.map((e, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[7px] top-1">
                    <Dot />
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between">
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
                  <ul className="list-disc pl-5 space-y-1 mt-1">
                    {(e.bullets || []).map((b, bi) => (
                      <li key={bi} className="text-sm leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {data.showSections?.projects !== false && (data.projects?.length || 0) > 0 && (
        <>
          <SectionTitle>Projects</SectionTitle>
          <div className="space-y-3">
            {data.projects!.map((p, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between">
                  <div className="font-medium">{p.name}</div>
                  {p.tech && <div className="text-xs text-muted-foreground">{p.tech}</div>}
                </div>
                {p.link && (
                  <a className="underline text-xs" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.link}
                  </a>
                )}
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  {(p.bullets || []).map((b, bi) => (
                    <li key={bi} className="text-sm leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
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
    </article>
  )
}
