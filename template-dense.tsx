import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateDense({ data }: { data: ResumeData }) {
  return (
    <article className="p-5 text-[0.9rem] leading-5">
      <header className="mb-2">
        <h1 className="text-xl font-semibold">{data.name}</h1>
        <div className="text-[11px] text-muted-foreground">{data.title}</div>
      </header>

      {data.summary && data.showSections?.summary !== false && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p className="text-[13px]">{data.summary}</p>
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
