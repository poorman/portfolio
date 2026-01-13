import Image from 'next/image'
import { Testimonial } from '@/lib/types'
import { urlFor } from '@/lib/sanity'

interface TestimonialsProps {
  testimonials: Testimonial[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <section className="container-custom py-20">
      <h2 className="section-title text-center mb-12">Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div key={testimonial._id} className="card">
            <div className="flex items-center gap-4 mb-4">
              {testimonial.image && (
                <div className="relative h-16 w-16 rounded-full overflow-hidden">
                  <Image
                    src={urlFor(testimonial.image).width(100).height(100).url()}
                    alt={testimonial.image.alt || testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <h3 className="font-bold">{testimonial.name}</h3>
                <p className="text-sm text-gray-400">
                  {testimonial.role}
                  {testimonial.company && ` at ${testimonial.company}`}
                </p>
              </div>
            </div>
            <p className="text-gray-300 italic">"{testimonial.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  )
}

