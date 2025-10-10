import type { ResumeData } from "@/components/resume-builder/types"
import { BulletList } from "./shared"

export function TemplatePillar({ data }: { data: ResumeData }) {
  return (
    <article className="grid grid-cols-4">
      <aside className="col-span-1 p-6 border-r" style={{ borderColor: "var(--accent-color, var(--color-primary))" }}>
        <h1 className="text-xl font-semibold">{data.name}</h1>
        <p className="text-xs text-muted-foreground mb-3">{data.title}</p>
        <div className="space-y-1 text-xs">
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
      </aside>
      <section className="col-span-3 p-6">
        {data.summary && data.showSections?.summary !== false && (
          <>
            <h3 className="text-xs font-semibold mb-2" style={{ color: "var(--accent-color, var(--color-primary))" }}>
              Summary
            </h3>
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </>
        )}
        {data.showSections?.experience !== false && (data.experience?.length || 0) > 0 && (
          <>
            <h3
              className="text-xs font-semibold mt-4 mb-2"
              style={{ color: "var(--accent-color, var(--color-primary))" }}
            >
              Experience
            </h3>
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
      </section>
    </article>
  )
}
