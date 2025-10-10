"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { ResumeData, ResumeEducation, ResumeExperience, ResumeLink, ResumeProject } from "./types"

type Props = {
  value: ResumeData
  onChange: (next: ResumeData) => void
}

export function ResumeEditor({ value, onChange }: Props) {
  const v = value

  const update = <K extends keyof ResumeData>(key: K, val: ResumeData[K]) => {
    onChange({ ...v, [key]: val })
  }

  const updateShow = (key: keyof NonNullable<ResumeData["showSections"]>, val: boolean) => {
    onChange({
      ...v,
      showSections: { ...v.showSections, [key]: val },
    })
  }

  // Helpers
  const setLink = (i: number, patch: Partial<ResumeLink>) => {
    const next = (v.links || []).map((it, idx) => (idx === i ? { ...it, ...patch } : it))
    update("links", next)
  }
  const addLink = () => update("links", [...(v.links || []), { label: "Link", url: "https://example.com" }])
  const removeLink = (i: number) =>
    update(
      "links",
      (v.links || []).filter((_, idx) => idx !== i),
    )

  const setSkill = (i: number, val: string) => {
    const next = (v.skills || []).map((it, idx) => (idx === i ? val : it))
    update("skills", next)
  }
  const addSkill = () => update("skills", [...(v.skills || []), "New Skill"])
  const removeSkill = (i: number) =>
    update(
      "skills",
      (v.skills || []).filter((_, idx) => idx !== i),
    )

  const setExp = (i: number, patch: Partial<ResumeExperience>) => {
    const next = (v.experience || []).map((it, idx) => (idx === i ? { ...it, ...patch } : it))
    update("experience", next)
  }
  const addExp = () =>
    update("experience", [
      ...(v.experience || []),
      { company: "Company", role: "Role", start: "YYYY", end: "YYYY", bullets: [] },
    ])
  const removeExp = (i: number) =>
    update(
      "experience",
      (v.experience || []).filter((_, idx) => idx !== i),
    )
  const setExpBullet = (ei: number, bi: number, val: string) => {
    const exp = (v.experience || [])[ei]
    const nextBullets = (exp?.bullets || []).map((b, idx) => (idx === bi ? val : b))
    setExp(ei, { bullets: nextBullets })
  }
  const addExpBullet = (ei: number) => {
    const exp = (v.experience || [])[ei]
    setExp(ei, { bullets: [...(exp?.bullets || []), "Accomplishment or responsibility"] })
  }
  const removeExpBullet = (ei: number, bi: number) => {
    const exp = (v.experience || [])[ei]
    setExp(ei, { bullets: (exp?.bullets || []).filter((_, idx) => idx !== bi) })
  }

  const setProj = (i: number, patch: Partial<ResumeProject>) => {
    const next = (v.projects || []).map((it, idx) => (idx === i ? { ...it, ...patch } : it))
    update("projects", next)
  }
  const addProj = () => update("projects", [...(v.projects || []), { name: "Project", tech: "", bullets: [] }])
  const removeProj = (i: number) =>
    update(
      "projects",
      (v.projects || []).filter((_, idx) => idx !== i),
    )
  const setProjBullet = (pi: number, bi: number, val: string) => {
    const p = (v.projects || [])[pi]
    const nextBullets = (p?.bullets || []).map((b, idx) => (idx === bi ? val : b))
    setProj(pi, { bullets: nextBullets })
  }
  const addProjBullet = (pi: number) => {
    const p = (v.projects || [])[pi]
    setProj(pi, { bullets: [...(p?.bullets || []), "Highlight or outcome"] })
  }
  const removeProjBullet = (pi: number, bi: number) => {
    const p = (v.projects || [])[pi]
    setProj(pi, { bullets: (p?.bullets || []).filter((_, idx) => idx !== bi) })
  }

  const setEdu = (i: number, patch: Partial<ResumeEducation>) => {
    const next = (v.education || []).map((it, idx) => (idx === i ? { ...it, ...patch } : it))
    update("education", next)
  }
  const addEdu = () =>
    update("education", [...(v.education || []), { school: "School", degree: "Degree", period: "YYYY — YYYY" }])
  const removeEdu = (i: number) =>
    update(
      "education",
      (v.education || []).filter((_, idx) => idx !== i),
    )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3">
        <Input placeholder="Full name" value={v.name} onChange={(e) => update("name", e.target.value)} />
        <Input
          placeholder="Title (e.g., Full-Stack Developer)"
          value={v.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </div>

      <Textarea placeholder="Summary" value={v.summary || ""} onChange={(e) => update("summary", e.target.value)} />

      <div className="grid grid-cols-2 gap-3">
        <Input placeholder="Email" value={v.email || ""} onChange={(e) => update("email", e.target.value)} />
        <Input placeholder="Phone" value={v.phone || ""} onChange={(e) => update("phone", e.target.value)} />
        <Input placeholder="Location" value={v.location || ""} onChange={(e) => update("location", e.target.value)} />
        <Input
          placeholder="Website (https://...)"
          value={v.website || ""}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Links</h3>
          <Button size="sm" variant="secondary" onClick={addLink}>
            Add
          </Button>
        </div>
        <div className="space-y-3">
          {(v.links || []).map((l, i) => (
            <div key={i} className="grid grid-cols-5 gap-2">
              <Input
                className="col-span-2"
                placeholder="Label"
                value={l.label}
                onChange={(e) => setLink(i, { label: e.target.value })}
              />
              <Input
                className="col-span-3"
                placeholder="URL (https://...)"
                value={l.url}
                onChange={(e) => setLink(i, { url: e.target.value })}
              />
              <div className="col-span-5 flex justify-end">
                <Button size="sm" variant="ghost" onClick={() => removeLink(i)}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Skills</h3>
          <Button size="sm" variant="secondary" onClick={addSkill}>
            Add
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(v.skills || []).map((s, i) => (
            <div key={i} className="flex gap-2">
              <Input value={s} onChange={(e) => setSkill(i, e.target.value)} />
              <Button size="sm" variant="ghost" onClick={() => removeSkill(i)}>
                x
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Experience</h3>
          <div className="flex items-center gap-3">
            <label className="text-xs flex items-center gap-1">
              <input
                type="checkbox"
                checked={!!v.showSections?.experience}
                onChange={(e) => updateShow("experience", e.target.checked)}
              />
              Show section
            </label>
            <Button size="sm" variant="secondary" onClick={addExp}>
              Add
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {(v.experience || []).map((exp, i) => (
            <div key={i} className="border border-border rounded-md p-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => setExp(i, { company: e.target.value })}
                />
                <Input placeholder="Role" value={exp.role} onChange={(e) => setExp(i, { role: e.target.value })} />
                <Input placeholder="Start" value={exp.start} onChange={(e) => setExp(i, { start: e.target.value })} />
                <Input placeholder="End" value={exp.end} onChange={(e) => setExp(i, { end: e.target.value })} />
                <Input
                  placeholder="Location (optional)"
                  value={exp.location || ""}
                  onChange={(e) => setExp(i, { location: e.target.value })}
                />
                <Input
                  placeholder="Link (optional)"
                  value={exp.link || ""}
                  onChange={(e) => setExp(i, { link: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">Bullets</div>
                  <Button size="sm" variant="secondary" onClick={() => addExpBullet(i)}>
                    Add bullet
                  </Button>
                </div>
                {(exp.bullets || []).map((b, bi) => (
                  <div key={bi} className="flex gap-2">
                    <Input value={b} onChange={(e) => setExpBullet(i, bi, e.target.value)} />
                    <Button size="sm" variant="ghost" onClick={() => removeExpBullet(i, bi)}>
                      x
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button size="sm" variant="ghost" onClick={() => removeExp(i)}>
                  Remove Experience
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Projects</h3>
          <div className="flex items-center gap-3">
            <label className="text-xs flex items-center gap-1">
              <input
                type="checkbox"
                checked={!!v.showSections?.projects}
                onChange={(e) => updateShow("projects", e.target.checked)}
              />
              Show section
            </label>
            <Button size="sm" variant="secondary" onClick={addProj}>
              Add
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {(v.projects || []).map((p, i) => (
            <div key={i} className="border border-border rounded-md p-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="Name" value={p.name} onChange={(e) => setProj(i, { name: e.target.value })} />
                <Input
                  placeholder="Link (https://...)"
                  value={p.link || ""}
                  onChange={(e) => setProj(i, { link: e.target.value })}
                />
                <Input
                  className="col-span-2"
                  placeholder="Tech (comma-separated)"
                  value={p.tech || ""}
                  onChange={(e) => setProj(i, { tech: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">Bullets</div>
                  <Button size="sm" variant="secondary" onClick={() => addProjBullet(i)}>
                    Add bullet
                  </Button>
                </div>
                {(p.bullets || []).map((b, bi) => (
                  <div key={bi} className="flex gap-2">
                    <Input value={b} onChange={(e) => setProjBullet(i, bi, e.target.value)} />
                    <Button size="sm" variant="ghost" onClick={() => removeProjBullet(i, bi)}>
                      x
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button size="sm" variant="ghost" onClick={() => removeProj(i)}>
                  Remove Project
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Education</h3>
          <div className="flex items-center gap-3">
            <label className="text-xs flex items-center gap-1">
              <input
                type="checkbox"
                checked={!!v.showSections?.education}
                onChange={(e) => updateShow("education", e.target.checked)}
              />
              Show section
            </label>
            <Button size="sm" variant="secondary" onClick={addEdu}>
              Add
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {(v.education || []).map((ed, i) => (
            <div key={i} className="border border-border rounded-md p-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="School" value={ed.school} onChange={(e) => setEdu(i, { school: e.target.value })} />
                <Input placeholder="Degree" value={ed.degree} onChange={(e) => setEdu(i, { degree: e.target.value })} />
                <Input placeholder="Period" value={ed.period} onChange={(e) => setEdu(i, { period: e.target.value })} />
                <Input
                  placeholder="Details (optional)"
                  value={ed.details || ""}
                  onChange={(e) => setEdu(i, { details: e.target.value })}
                />
              </div>
              <div className="flex justify-end">
                <Button size="sm" variant="ghost" onClick={() => removeEdu(i)}>
                  Remove Education
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs flex items-center gap-1">
          <input
            type="checkbox"
            checked={!!v.showSections?.summary}
            onChange={(e) => updateShow("summary", e.target.checked)}
          />
          Show Summary
        </label>
        <label className="text-xs flex items-center gap-1">
          <input
            type="checkbox"
            checked={!!v.showSections?.skills}
            onChange={(e) => updateShow("skills", e.target.checked)}
          />
          Show Skills
        </label>
      </div>
    </div>
  )
}
