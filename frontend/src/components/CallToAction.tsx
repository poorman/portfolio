import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="container-custom py-20">
      <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Let's Build Something Amazing
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          I'm always interested in new opportunities and collaborations. 
          Whether you have a project in mind or just want to connect, let's talk.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="px-8 py-4 bg-white text-primary font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Get In Touch
          </Link>
          <a
            href="mailto:contact@pbieda.com"
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-primary transition-colors duration-200"
          >
            Send Email
          </a>
        </div>
      </div>
    </section>
  )
}

