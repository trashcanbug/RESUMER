export type ResumeLink = {
  label: string
  url: string
}

export type ResumeExperience = {
  company: string
  role: string
  start: string
  end: string
  location?: string
  bullets: string[]
  link?: string
}

export type ResumeProject = {
  name: string
  link?: string
  tech?: string
  bullets: string[]
}

export type ResumeEducation = {
  school: string
  degree: string
  period: string
  details?: string
}

export type ResumeData = {
  name: string
  title: string
  summary?: string
  email?: string
  phone?: string
  location?: string
  website?: string
  links?: ResumeLink[]
  skills?: string[]
  experience?: ResumeExperience[]
  projects?: ResumeProject[]
  education?: ResumeEducation[]
  showSections?: {
    summary?: boolean
    skills?: boolean
    experience?: boolean
    projects?: boolean
    education?: boolean
  }
}
