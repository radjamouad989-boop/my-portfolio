export interface Project {
  id: number
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Vein Viewer Device",
    description: "جهاز تصوير الأوردة بالأشعة تحت الحمراء",
    techStack: ["Python", "OpenCV", "Fusion 360"],
  },
  {
    id: 2,
    title: "My Portfolio",
    description: "موقع شخصي بـ Next.js و TypeScript",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "localhost:3000",
  },
  {
    id: 3,
    title: "ملعب الولايات",
    description: "تطبيق ويب لمشجعي كرة القدم الجزائريين لكأس العالم 2026",
    techStack: ["Flask", "SQLAlchemy", "Python"],
  },
]