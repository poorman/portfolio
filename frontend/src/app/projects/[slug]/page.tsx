import { client } from '@/lib/sanity'
import { projectBySlugQuery, projectsQuery } from '@/lib/queries'
import { Project } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import ProjectGallery from '@/components/ProjectGallery'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await client.fetch<Project>(projectBySlugQuery, { slug: params.slug })

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} - PBieda Portfolio`,
    description: project.description,
  }
}

async function getData(slug: string) {
  const project = await client.fetch<Project>(projectBySlugQuery, { slug })
  return { project }
}

// Portable Text components for custom rendering
const portableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <div className="relative h-96 my-8 rounded-lg overflow-hidden">
        <Image
          src={urlFor(value).width(1200).height(600).url()}
          alt={value.alt || 'Project image'}
          fill
          className="object-cover"
        />
        {value.caption && (
          <p className="text-center text-sm text-gray-500 mt-2">{value.caption}</p>
        )}
      </div>
    ),
    code: ({ value }: any) => (
      <div className="my-6 rounded-lg overflow-hidden">
        {value.filename && (
          <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300 border-b border-gray-700">
            {value.filename}
          </div>
        )}
        <SyntaxHighlighter
          language={value.language || 'javascript'}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            borderRadius: value.filename ? '0 0 0.5rem 0.5rem' : '0.5rem',
          }}
        >
          {value.code}
        </SyntaxHighlighter>
      </div>
    ),
  },
  marks: {
    link: ({ children, value }: any) => {
      const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined
      const target = !value.href.startsWith('/') ? '_blank' : undefined
      return (
        <a href={value.href} rel={rel} target={target} className="text-primary hover:underline">
          {children}
        </a>
      )
    },
  },
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const { project } = await getData(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="container-custom py-20">
      <Link
        href="/projects"
        className="inline-flex items-center text-primary hover:underline mb-8"
      >
        ← Back to Projects
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">{project.title}</h1>

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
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

        {project.mainImage && (
          <div className="hidden md:block relative h-96 rounded-2xl overflow-hidden mb-8">
            <Image
              src={urlFor(project.mainImage).width(1200).height(600).url()}
              alt={project.mainImage.alt || project.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="flex gap-4 mb-8">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Live Demo
            </a>
          )}
        </div>

        {project.longDescription && (
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <PortableText value={project.longDescription} components={portableTextComponents} />
          </div>
        )}

        {project.images && project.images.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Gallery</h2>
            <ProjectGallery
              images={project.images.map((image, index) => ({
                url: urlFor(image).width(1920).height(1080).url(),
                alt: image.alt || `Project image ${index + 1}`,
                caption: image.caption,
              }))}
            />
          </div>
        )}
      </div>
    </div>
  )
}

