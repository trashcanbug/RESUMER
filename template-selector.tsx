"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Props = {
  value: string
  onChange: (v: string) => void
}

export function TemplateSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Template</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Pick a template" />
        </SelectTrigger>
        <SelectContent>
          {/* Original 6 */}
          <SelectItem value="classic">Classic Serif</SelectItem>
          <SelectItem value="modern">Modern Accent Bar</SelectItem>
          <SelectItem value="sidebar">Two-Column Sidebar</SelectItem>
          <SelectItem value="minimal">Minimal Rule</SelectItem>
          <SelectItem value="banner">Bold Banner</SelectItem>
          <SelectItem value="timeline">Timeline</SelectItem>

          {/* New 19 */}
          <SelectItem value="centered">Centered</SelectItem>
          <SelectItem value="elegant">Elegant</SelectItem>
          <SelectItem value="underline">Underline</SelectItem>
          <SelectItem value="outline">Outline</SelectItem>
          <SelectItem value="rail">Left Rail</SelectItem>
          <SelectItem value="compact">Compact</SelectItem>
          <SelectItem value="split">Split</SelectItem>
          <SelectItem value="grid">Grid</SelectItem>
          <SelectItem value="panoramic">Panoramic</SelectItem>
          <SelectItem value="card">Card Sections</SelectItem>
          <SelectItem value="dense">Dense</SelectItem>
          <SelectItem value="clean">Clean</SelectItem>
          <SelectItem value="slim">Slim</SelectItem>
          <SelectItem value="stacked">Stacked</SelectItem>
          <SelectItem value="pillar">Pillar</SelectItem>
          <SelectItem value="caps">Caps</SelectItem>
          <SelectItem value="mono">Monospace</SelectItem>
          <SelectItem value="tech">Tech</SelectItem>
          <SelectItem value="notebook">Notebook</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
