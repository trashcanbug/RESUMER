import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateSlim({ data }: { data: ResumeData }) {
  return (
    <article className="p-6 max-w-[46rem]">
      <header className="mb-2">
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <p className="text-xs text-muted-foreground">{data.title}</p>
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
          <div className="space-y-2">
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
    </article>
  )
}
