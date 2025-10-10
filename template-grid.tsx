import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateGrid({ data }: { data: ResumeData }) {
  return (
    <article className="p-6">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <div className="text-xs text-muted-foreground">{data.title}</div>
      </header>

      <div className="grid grid-cols-3 gap-4">
        <section className="col-span-1 space-y-4">
          {data.showSections?.skills !== false && (data.skills?.length || 0) > 0 && (
            <div>
              <h3 className="text-xs font-semibold mb-2" style={{ color: "var(--accent-color, var(--color-primary))" }}>
                Skills
              </h3>
              <ul className="text-xs space-y-1 list-disc pl-4">
                {data.skills!.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {data.showSections?.education !== false && (data.education?.length || 0) > 0 && (
            <div>
              <h3 className="text-xs font-semibold mb-2" style={{ color: "var(--accent-color, var(--color-primary))" }}>
                Education
              </h3>
              <div className="space-y-1 text-sm">
                {data.education!.map((ed, i) => (
                  <div key={i}>
                    <div className="font-medium">{ed.school}</div>
                    <div className="text-xs text-muted-foreground">
                      {ed.degree} · {ed.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
        <section className="col-span-2 space-y-4">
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
        </section>
      </div>
    </article>
  )
}
