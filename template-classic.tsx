import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList, HeaderBlock, SectionTitle, SkillChips } from "./shared"

export function TemplateClassic({ data }: { data: ResumeData }) {
  return (
    <article className="p-6 font-serif">
      <HeaderBlock data={data} />

      {data.showSections?.summary !== false && data.summary && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </>
      )}

      {data.showSections?.skills !== false && (data.skills?.length || 0) > 0 && (
        <>
          <SectionTitle>Skills</SectionTitle>
          <SkillChips skills={data.skills!} />
        </>
      )}

      {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-3">
            {data.experience!.map((e, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-medium">
                    {e.role} · {e.company}{" "}
                    {e.link && (
                      <a className="underline text-xs ml-2" href={e.link} target="_blank" rel="noopener noreferrer">
                        {e.link}
                      </a>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {e.start} — {e.end} {e.location ? `· ${e.location}` : ""}
                  </div>
                </div>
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
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-medium">
                    {p.name}{" "}
                    {p.link && (
                      <a className="underline text-xs ml-2" href={p.link} target="_blank" rel="noopener noreferrer">
                        {p.link}
                      </a>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{p.tech}</div>
                </div>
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
                {ed.details && <div className="text-sm">{ed.details}</div>}
              </div>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
