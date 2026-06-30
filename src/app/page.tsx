import { projects } from "@/data/projects"
import ProjectCard from "@/components/ProjectCard"

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-20">
      <div className="mb-16">
        <p className="text-blue-600 font-medium mb-2">مرحباً، أنا</p>
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          معاذ 👋
        </h1>
        <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
          طالب هندسة كهربائية ومطور Full-Stack متخصص في تطبيقات الذكاء الاصطناعي
        </p>
        <div className="flex gap-4 mt-8">
          <a href="/about" className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors duration-200 font-medium">
            من أنا؟
          </a>
          <a href="#projects" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:border-blue-300 transition-colors duration-200 font-medium">
            مشاريعي
          </a>
        </div>
      </div>

      <h2 id="projects" className="text-2xl font-bold text-gray-900 mb-8">
        🚀 مشاريعي
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  )
}