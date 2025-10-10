import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle, SkillChips } from "./shared"

export function TemplateModern({ data }: { data: ResumeData }) {
  return (
    <article className="grid grid-cols-[6px_1fr]">
      <div aria-hidden style={{ background: "var(--accent-color, var(--color-primary))" }} className="rounded-l" />
      <div className="p-6">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold leading-tight">{data.name}</h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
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
            {(data.links || []).map((l, i) => (
              <a key={i} className="underline" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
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
            <div className="space-y-4">
              {data.experience!.map((e, i) => (
                <div
                  key={i}
                  className="border-l-2 pl-3"
                  style={{ borderColor: "var(--accent-color, var(--color-primary))" }}
                >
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
            <SkillChips skills={data.skills!} />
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
