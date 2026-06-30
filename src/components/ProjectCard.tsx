import { Project } from "@/data/projects"

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <div className="group border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300 cursor-pointer">
      <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
        {project.title}
      </h2>
      <p className="text-gray-500 mt-2 text-sm leading-relaxed">
        {project.description}
      </p>
      <div className="flex gap-2 mt-4 flex-wrap">
        {project.techStack.map((tech) => (
          <span key={tech} className="bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full text-xs font-medium">
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}