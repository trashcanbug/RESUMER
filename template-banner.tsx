import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateBanner({ data }: { data: ResumeData }) {
  return (
    <article className="p-0">
      <div
        className="px-6 py-4"
        style={{
          background: "var(--accent-color, var(--color-primary))",
          color: "var(--color-primary-foreground)",
        }}
      >
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <p className="text-xs opacity-90">{data.title}</p>
        <div className="mt-1 text-xs flex flex-wrap gap-x-3 gap-y-1">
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
          {(data.links || []).map((l, i) => (
            <a key={i} className="underline" href={l.url} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <div className="p-6">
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

        {data.showSections?.skills !== false && (data.skills?.length || 0) > 0 && (
          <>
            <SectionTitle>Skills</SectionTitle>
            <p className="text-sm">{data.skills!.join(" • ")}</p>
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
