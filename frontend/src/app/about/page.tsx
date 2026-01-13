import { client } from '@/lib/sanity'
import { profileQuery, experiencesQuery, skillsQuery } from '@/lib/queries'
import { Profile, Experience, Skill } from '@/lib/types'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export const metadata = {
  title: 'About Peter Bieda',
  description: 'Learn more about my experience, skills, and background in software development and high-frequency trading systems.',
}

async function getData() {
  try {
    const [profile, experiences, skills] = await Promise.all([
      client.fetch<Profile>(profileQuery).catch(() => null),
      client.fetch<Experience[]>(experiencesQuery).catch(() => []),
      client.fetch<Skill[]>(skillsQuery).catch(() => []),
    ])

    return { profile, experiences, skills }
  } catch (error) {
    return { profile: null, experiences: [], skills: [] }
  }
}

export default async function AboutPage() {
  const { profile, experiences, skills } = await getData()

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  return (
    <div className="container-custom py-12 md:py-20">
      {/* Profile Section */}
      <section className="mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Profile Image */}
          {profile?.image && (
            <div className="lg:col-span-1">
              <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl border border-gray-800/50 bg-gradient-to-br from-primary/10 to-secondary/10">
                <Image
                  src={urlFor(profile.image).width(600).height(600).url()}
                  alt={profile.image.alt || profile.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              </div>
            </div>
          )}
          
          {/* Bio Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {profile?.name || 'About Me'}
              </h1>
              {profile?.title && (
                <p className="text-xl md:text-2xl text-gray-400 font-medium">
                  {profile.title}
                </p>
              )}
            </div>
            
            {profile?.bio && (
              <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-p:leading-relaxed prose-strong:text-white dark:prose-strong:text-gray-100 prose-a:text-primary hover:prose-a:text-primary/80 prose-ul:text-gray-300 prose-li:text-gray-300 mb-8">
                <PortableText value={profile.bio} />
              </div>
            )}
            
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-800">
              {profile?.location && (
                <div className="flex items-center gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-medium">{profile.location}</span>
                </div>
              )}
              {profile?.email && (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a 
                    href={`mailto:${profile.email}`} 
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      {experiences && experiences.length > 0 && (
        <section className="mb-24">
          <div className="mb-12">
            <h2 className="section-title mb-4">Professional Experience</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
          </div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div 
                key={exp._id} 
                className="group relative bg-dark-lighter/50 backdrop-blur-sm rounded-2xl border border-gray-800/50 p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Timeline indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl"></div>
                
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-lg md:text-xl text-gray-300 font-medium mb-3">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
                    <span className="text-sm font-medium text-primary">
                      {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    <span className="text-gray-500">—</span>
                    <span className="text-sm font-medium text-primary">
                      {exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A'}
                    </span>
                  </div>
                </div>
                
                {exp.description && (
                  <div className="prose prose-sm dark:prose-invert max-w-none prose-p:text-gray-300 prose-p:leading-relaxed mb-6">
                    <PortableText value={exp.description} />
                  </div>
                )}
                
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-300">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="pt-6 border-t border-gray-800">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 text-sm font-medium bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/20 rounded-lg hover:border-primary/40 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills Section */}
      {Object.keys(groupedSkills).length > 0 && (
        <section>
          <div className="mb-12">
            <h2 className="section-title mb-4">Technical Skills</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div 
                key={category} 
                className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl border border-gray-800/50 p-8 hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-6 capitalize text-white flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-primary to-secondary rounded-full"></span>
                  {category.replace(/-/g, ' ')}
                </h3>
                <div className="space-y-5">
                  {categorySkills.map((skill) => (
                    <div key={skill._id} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-200 font-medium">{skill.name}</span>
                        <div className="flex items-center gap-3">
                          {skill.yearsOfExperience && (
                            <span className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-800/50 rounded">
                              {skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? 'year' : 'years'}
                            </span>
                          )}
                          <span className="text-sm font-semibold text-primary min-w-[3rem] text-right">
                            {skill.proficiency}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-800/50 rounded-full h-2.5 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary via-primary to-secondary h-2.5 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-primary/50"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

