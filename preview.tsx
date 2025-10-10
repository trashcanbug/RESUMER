"use client"

import type React from "react"

import type { ResumeData } from "./types"
import { TemplateClassic } from "@/components/resume-templates/template-classic"
import { TemplateModern } from "@/components/resume-templates/template-modern"
import { TemplateSidebar } from "@/components/resume-templates/template-sidebar"
import { TemplateMinimal } from "@/components/resume-templates/template-minimal"
import { TemplateBanner } from "@/components/resume-templates/template-banner"
import { TemplateTimeline } from "@/components/resume-templates/template-timeline"
import { TemplateCentered } from "@/components/resume-templates/template-centered"
import { TemplateElegant } from "@/components/resume-templates/template-elegant"
import { TemplateUnderline } from "@/components/resume-templates/template-underline"
import { TemplateOutline } from "@/components/resume-templates/template-outline"
import { TemplateRail } from "@/components/resume-templates/template-rail"
import { TemplateCompact } from "@/components/resume-templates/template-compact"
import { TemplateSplit } from "@/components/resume-templates/template-split"
import { TemplateGrid } from "@/components/resume-templates/template-grid"
import { TemplatePanoramic } from "@/components/resume-templates/template-panoramic"
import { TemplateCard } from "@/components/resume-templates/template-card"
import { TemplateDense } from "@/components/resume-templates/template-dense"
import { TemplateClean } from "@/components/resume-templates/template-clean"
import { TemplateSlim } from "@/components/resume-templates/template-slim"
import { TemplateStacked } from "@/components/resume-templates/template-stacked"
import { TemplatePillar } from "@/components/resume-templates/template-pillar"
import { TemplateCaps } from "@/components/resume-templates/template-caps"
import { TemplateMono } from "@/components/resume-templates/template-mono"
import { TemplateTech } from "@/components/resume-templates/template-tech"
import { TemplateNotebook } from "@/components/resume-templates/template-notebook"

type Props = {
  data: ResumeData
  template: string
  accentColor: string
  baseFontPx: number
}

export function ResumePreview({ data, template, accentColor, baseFontPx }: Props) {
  const styleVars = {
    // allow templates to reference var(--accent-color)
    ["--accent-color" as any]: accentColor,
    fontSize: `${baseFontPx}px`,
    lineHeight: 1.45,
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-medium">Live Preview</h2>
        <span className="text-xs text-muted-foreground">Only the preview prints to PDF</span>
      </div>
      <div id="resume-preview" style={styleVars as React.CSSProperties} className="bg-card text-foreground">
        {template === "classic" && <TemplateClassic data={data} />}
        {template === "modern" && <TemplateModern data={data} />}
        {template === "sidebar" && <TemplateSidebar data={data} />}
        {template === "minimal" && <TemplateMinimal data={data} />}
        {template === "banner" && <TemplateBanner data={data} />}
        {template === "timeline" && <TemplateTimeline data={data} />}
        {template === "centered" && <TemplateCentered data={data} />}
        {template === "elegant" && <TemplateElegant data={data} />}
        {template === "underline" && <TemplateUnderline data={data} />}
        {template === "outline" && <TemplateOutline data={data} />}
        {template === "rail" && <TemplateRail data={data} />}
        {template === "compact" && <TemplateCompact data={data} />}
        {template === "split" && <TemplateSplit data={data} />}
        {template === "grid" && <TemplateGrid data={data} />}
        {template === "panoramic" && <TemplatePanoramic data={data} />}
        {template === "card" && <TemplateCard data={data} />}
        {template === "dense" && <TemplateDense data={data} />}
        {template === "clean" && <TemplateClean data={data} />}
        {template === "slim" && <TemplateSlim data={data} />}
        {template === "stacked" && <TemplateStacked data={data} />}
        {template === "pillar" && <TemplatePillar data={data} />}
        {template === "caps" && <TemplateCaps data={data} />}
        {template === "mono" && <TemplateMono data={data} />}
        {template === "tech" && <TemplateTech data={data} />}
        {template === "notebook" && <TemplateNotebook data={data} />}
      </div>
    </div>
  )
}
