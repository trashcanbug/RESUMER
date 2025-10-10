import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateSidebar({ data }: { data: ResumeData }) {
  return (
    <article className="grid grid-cols-3">
      <aside
        className="col-span-1 p-6"
        style={{
          background: "color-mix(in oklab, var(--accent-color, var(--color-primary)) 10%, var(--color-card) 90%)",
        }}
      >
        <h1 className="text-xl font-semibold">{data.name}</h1>
        <p className="text-xs text-muted-foreground mb-3">{data.title}</p>

        <div className="space-y-2 text-xs">
          {data.email && (
            <div>
              <a className="underline" href={`mailto:${data.email}`}>
                {data.email}
              </a>
            </div>
          )}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
          {data.website && (
            <div>
              <a className="underline" href={data.website} target="_blank" rel="noopener noreferrer">
                {data.website}
              </a>
            </div>
          )}
          {(data.links || []).map((l, i) => (
            <div key={i}>
              <a className="underline" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </div>
          ))}
        </div>

        {data.showSections?.skills !== false && (data.skills?.length || 0) > 0 && (
          <div className="mt-4">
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
      </aside>

      <section className="col-span-2 p-6">
        {data.showSections?.summary !== false && data.summary && (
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
                  <div className="flex items-baseline justify-between">
                    <div className="font-medium">{p.name}</div>
                    {p.tech && <div className="text-xs text-muted-foreground">{p.tech}</div>}
                  </div>
                  {p.link && (
                    <a className="underline text-xs" href={p.link} target="_blank" rel="noopener noreferrer">
                      {p.link}
                    </a>
                  )}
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
      </section>
    </article>
  )
}
