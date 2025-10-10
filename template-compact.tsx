import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateCompact({ data }: { data: ResumeData }) {
  return (
    <article className="p-5 text-[0.92rem] leading-5">
      <header className="mb-2">
        <h1 className="text-xl font-semibold leading-tight">{data.name}</h1>
        <div className="text-xs text-muted-foreground flex flex-wrap gap-2">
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
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm">{data.summary}</p>
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-2">
            {data.experience!.map((e, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between">
                  <div className="font-medium">
                    {e.role} · {e.company}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {e.start} — {e.end}
                  </div>
                </div>
                {e.link && (
                  <a className="underline text-[11px]" href={e.link} target="_blank" rel="noopener noreferrer">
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
          <div className="space-y-2">
            {data.projects!.map((p, i) => (
              <div key={i}>
                <div className="font-medium">{p.name}</div>
                {p.link && (
                  <a className="underline text-[11px]" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.link}
                  </a>
                )}
                {p.tech && <div className="text-[11px] text-muted-foreground">{p.tech}</div>}
                <BulletList items={p.bullets || []} />
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
