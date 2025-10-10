import type React from "react"
import type { ResumeData } from "@/components/resume-builder/types"

export function HeaderBlock({ data }: { data: ResumeData }) {
  return (
    <header className="mb-3">
      <h1 className="text-2xl font-semibold leading-tight">{data.name}</h1>
      <p className="text-sm text-muted-foreground">{data.title}</p>
      <div className="mt-2 text-xs text-muted-foreground flex flex-wrap gap-x-3 gap-y-1">
        {data.email && (
          <a href={`mailto:${data.email}`} className="underline hover:no-underline">
            {data.email}
          </a>
        )}
        {data.phone && <span>{data.phone}</span>}
        {data.location && <span>{data.location}</span>}
        {data.website && (
          <a className="underline hover:no-underline" href={data.website} target="_blank" rel="noopener noreferrer">
            {data.website}
          </a>
        )}
        {(data.links || []).map((l, i) => (
          <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">
            {l.label}
          </a>
        ))}
      </div>
    </header>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="mt-4 mb-2 text-sm font-semibold tracking-wide"
      style={{ color: "var(--accent-color, var(--color-primary))" }}
    >
      {children}
    </h2>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1">
      {items.map((b, i) => (
        <li key={i} className="text-sm leading-relaxed">
          {b}
        </li>
      ))}
    </ul>
  )
}

export function SkillChips({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((s, i) => (
        <span
          key={i}
          className="text-xs px-2 py-1 rounded-full border"
          style={{
            borderColor: "var(--accent-color, var(--color-primary))",
            color: "var(--accent-color, var(--color-primary))",
          }}
        >
          {s}
        </span>
      ))}
    </div>
  )
}
