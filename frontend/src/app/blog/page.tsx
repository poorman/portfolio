import { client } from '@/lib/sanity'
import { blogPostsQuery, categoriesQuery } from '@/lib/queries'
import { BlogPost, Category } from '@/lib/types'
import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export const metadata = {
  title: 'Blog - Peter Bieda',
  description: 'Read articles about software development, high-frequency trading systems, system architecture, and more.',
}

async function getData() {
  try {
    const [posts, categories] = await Promise.all([
      client.fetch<BlogPost[]>(blogPostsQuery).catch(() => []),
      client.fetch<Category[]>(categoriesQuery).catch(() => []),
    ])

    return { posts, categories }
  } catch (error) {
    return { posts: [], categories: [] }
  }
}

export default async function BlogPage() {
  const { posts, categories } = await getData()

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
    <div className="container-custom py-20">
      <h1 className="section-title text-center mb-4">Blog</h1>
      <p className="text-xl text-gray-400 text-center mb-12 max-w-3xl mx-auto">
        Insights on software development, high-frequency trading, system architecture, and more.
      </p>

      {categories && categories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/blog?category=${category.slug.current}`}
              className="px-4 py-2 bg-dark-lighter hover:bg-primary/20 border border-gray-700 hover:border-primary rounded-full transition-colors"
            >
              {category.title}
            </Link>
          ))}
        </div>
      )}

      {posts && posts.length > 0 ? (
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
              {post.featured && (
                <span className="inline-block px-3 py-1 text-xs bg-primary text-white rounded-full mb-2">
                  Featured
                </span>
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
              <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h2>
              {getExcerpt(post) && (
                <p className="text-gray-400 line-clamp-3 mb-4">{getExcerpt(post)}</p>
              )}
              {post.author && (
                <div className="flex items-center gap-2">
                  {post.author.image && (
                    <div className="relative h-8 w-8 rounded-full overflow-hidden">
                      <Image
                        src={urlFor(post.author.image).width(50).height(50).url()}
                        alt={post.author.image.alt || post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <span className="text-sm text-gray-400">{post.author.name}</span>
                </div>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-gray-400">No blog posts yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}

