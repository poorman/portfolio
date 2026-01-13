import Link from 'next/link'
import Image from 'next/image'
import { BlogPost } from '@/lib/types'
import { urlFor } from '@/lib/sanity'

interface FeaturedBlogPostsProps {
  posts: BlogPost[]
}

export default function FeaturedBlogPosts({ posts }: FeaturedBlogPostsProps) {
  if (!posts || posts.length === 0) {
    return null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getExcerpt = (post: BlogPost) => {
    if (post.excerpt) {
      return post.excerpt
    }

    if (post.body && Array.isArray(post.body)) {
      const plainText = post.body
        .filter((block: any) => block._type === 'block' && block.children)
        .map((block: any) => block.children.map((child: any) => child.text).join(''))
        .join('\n')
        .replace(/\s+/g, ' ')
        .trim()

      if (plainText) {
        return plainText.length > 200 ? `${plainText.slice(0, 197)}…` : plainText
      }
    }

    return ''
  }

  return (
    <section className="container-custom py-20 bg-dark-lighter/50">
      <h2 className="section-title text-center mb-12">Latest Blog Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slug.current}`}
            className="card group"
          >
            {post.mainImage && (
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={urlFor(post.mainImage).width(400).height(300).url()}
                  alt={post.mainImage.alt || post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              {post.categories && post.categories.length > 0 && (
                <>
                  <span>•</span>
                  <span className="text-primary">{post.categories[0].title}</span>
                </>
              )}
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>
            {getExcerpt(post) && (
              <p className="text-gray-400 line-clamp-3">{getExcerpt(post)}</p>
            )}
          </Link>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link href="/blog" className="btn-outline">
          View All Posts
        </Link>
      </div>
    </section>
  )
}

