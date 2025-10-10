import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, SectionTitle } from "./shared"

export function TemplateMono({ data }: { data: ResumeData }) {
  return (
    <article className="p-6 font-mono">
      <header className="mb-3">
        <h1 className="text-2xl font-semibold tracking-tight">{data.name}</h1>
        <div className="text-xs text-muted-foreground">{data.title}</div>
      </header>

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
    </article>
  )
}
