import { client } from '@/lib/sanity'
import { projectsQuery } from '@/lib/queries'
import { Project } from '@/lib/types'
import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export const metadata = {
  title: 'Projects by Peter Bieda',
  description: 'Explore my portfolio of software development projects, including high-frequency trading systems and full-stack applications.',
}

async function getData() {
  try {
    const projects = await client.fetch<Project[]>(projectsQuery).catch(() => [])
    return { projects }
  } catch (error) {
    return { projects: [] }
  }
}

export default async function ProjectsPage() {
  const { projects } = await getData()

  return (
    <div className="container-custom py-20">
      <h1 className="section-title text-center mb-4">Projects</h1>
      <p className="text-xl text-gray-400 text-center mb-12 max-w-3xl mx-auto">
        A collection of my work showcasing expertise in high-frequency trading systems, 
        full-stack development, and scalable application architecture.
      </p>

      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project._id}
              href={`/projects/${project.slug.current}`}
              className="card group"
            >
              {project.mainImage && (
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={urlFor(project.mainImage).width(400).height(300).url()}
                    alt={project.mainImage.alt || project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              {project.featured && (
                <span className="inline-block px-3 py-1 text-xs bg-primary text-white rounded-full mb-2">
                  Featured
                </span>
              )}
              <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h2>
              <p className="text-gray-400 mb-4">{project.description}</p>
              {project.techStack && project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-4">
                {project.githubUrl && (
                  <span className="text-sm text-gray-500 hover:text-primary">
                    GitHub →
                  </span>
                )}
                {project.liveUrl && (
                  <span className="text-sm text-gray-500 hover:text-primary">
                    Live Demo →
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-gray-400">No projects found. Check back soon!</p>
        </div>
      )}
    </div>
  )
}

