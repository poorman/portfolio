import { client } from '@/lib/sanity'
import { 
  profileQuery, 
  featuredProjectsQuery, 
  featuredBlogPostsQuery,
  testimonialsQuery 
} from '@/lib/queries'
import { Profile, Project, BlogPost, Testimonial } from '@/lib/types'
import Hero from '@/components/Hero'
import FeaturedProjects from '@/components/FeaturedProjects'
import FeaturedBlogPosts from '@/components/FeaturedBlogPosts'
import Testimonials from '@/components/Testimonials'
import CallToAction from '@/components/CallToAction'

export const dynamic = 'force-dynamic' // Force dynamic rendering
export const revalidate = 60 // Revalidate every 60 seconds

async function getData() {
  try {
    const [profile, projects, posts, testimonials] = await Promise.all([
      client.fetch<Profile>(profileQuery).catch(() => null),
      client.fetch<Project[]>(featuredProjectsQuery).catch(() => []),
      client.fetch<BlogPost[]>(featuredBlogPostsQuery).catch(() => []),
      client.fetch<Testimonial[]>(testimonialsQuery).catch(() => []),
    ])

    return { profile, projects, posts, testimonials }
  } catch (error) {
    return { profile: null, projects: [], posts: [], testimonials: [] }
  }
}

export default async function Home() {
  const { profile, projects, posts, testimonials } = await getData()

  return (
    <div className="space-y-20">
      <Hero profile={profile || undefined} />
      <FeaturedProjects projects={projects} />
      <FeaturedBlogPosts posts={posts} />
      {testimonials && testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
      <CallToAction />
    </div>
  )
}

