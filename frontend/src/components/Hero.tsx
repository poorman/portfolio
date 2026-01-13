import Link from 'next/link'
import Image from 'next/image'
import { Profile } from '@/lib/types'
import { urlFor } from '@/lib/sanity'

interface HeroProps {
  profile?: Profile
}

export default function Hero({ profile }: HeroProps) {
  return (
    <section className="container-custom py-20 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 fade-in">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="block text-gray-300">Hi, I'm</span>
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {profile?.name || 'Peter'}
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-400">
            {profile?.title || 'Senior Application Developer'}
          </p>
          <p className="text-lg text-gray-500 max-w-lg">
            Specializing in high-frequency trading systems, full-stack development, and building scalable applications 
            that process millions of transactions per second.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link href="/contact" className="btn-outline">
              Get In Touch
            </Link>
          </div>
          {profile?.social && (
            <div className="flex space-x-4 pt-4">
              {profile.social.github && (
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              )}
              {profile.social.linkedin && (
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>

        {profile?.image && (
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden fade-in">
            <Image
              src={urlFor(profile.image).width(600).height(600).url()}
              alt={profile.image.alt || profile.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  )
}

