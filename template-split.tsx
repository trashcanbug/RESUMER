import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateSplit({ data }: { data: ResumeData }) {
  return (
    <article className="grid grid-cols-3 gap-4 p-6">
      <aside className="col-span-1 space-y-4">
        <div>
          <h1 className="text-xl font-semibold">{data.name}</h1>
          <p className="text-xs text-muted-foreground">{data.title}</p>
          <div className="mt-1 text-xs space-y-1">
            {data.email && (
              <a className="underline block" href={`mailto:${data.email}`}>
                {data.email}
              </a>
            )}
            {data.website && (
              <a className="underline block" href={data.website} target="_blank" rel="noopener noreferrer">
                {data.website}
              </a>
            )}
          </div>
        </div>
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
      </aside>
      <section className="col-span-2">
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
            <div className="space-y-3">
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
    </article>
  )
}
