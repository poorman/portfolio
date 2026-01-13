import Link from 'next/link'
import Image from 'next/image'
import { Project } from '@/lib/types'
import { urlFor } from '@/lib/sanity'

interface FeaturedProjectsProps {
  projects: Project[]
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (!projects || projects.length === 0) {
    return null
  }

  return (
    <section className="container-custom py-20">
      <h2 className="section-title text-center mb-12">Featured Projects</h2>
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
            <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-400 mb-4">{project.description}</p>
            {project.techStack && project.techStack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link href="/projects" className="btn-outline">
          View All Projects
        </Link>
      </div>
    </section>
  )
}

