import { client } from '@/lib/sanity'
import { blogPostBySlugQuery, blogPostsQuery } from '@/lib/queries'
import { BlogPost } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity'
import { notFound } from 'next/navigation'
import BlogPostContent from '@/components/BlogPostContent'
import BlogHeroImage from '@/components/BlogHeroImage'

export const dynamic = 'force-dynamic'
export const revalidate = 60

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await client.fetch<BlogPost>(blogPostBySlugQuery, { slug: params.slug })

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - PBieda Blog`,
    description: post.excerpt || post.seo?.metaDescription || post.title,
    openGraph: post.seo?.ogImage
      ? {
        images: [urlFor(post.seo.ogImage).width(1200).height(630).url()],
      }
      : post.mainImage
        ? {
          images: [urlFor(post.mainImage).width(1200).height(630).url()],
        }
        : undefined,
  }
}

async function getData(slug: string) {
  const post = await client.fetch<BlogPost>(blogPostBySlugQuery, { slug })
  return { post }
}

// Pre-compute all image URLs from body blocks on the server
function buildImageUrlMap(body: any[]): Record<string, string> {
  const map: Record<string, string> = {}
  if (!body) return map
  for (const block of body) {
    if (block._type === 'image' && block.asset) {
      const key = block.asset._ref || block.asset._id || ''
      if (key && !map[key]) {
        map[key] = urlFor(block).width(1200).auto('format').url()
      }
    }
  }
  return map
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { post } = await getData(params.slug)

  if (!post) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="container-custom py-20">
      <Link
        href="/blog"
        className="inline-flex items-center text-primary hover:underline mb-8"
      >
        ← Back to Blog
      </Link>

      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-5xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-6">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.categories && post.categories.length > 0 && (
              <div className="flex gap-2">
                {post.categories.map((category) => (
                  <Link
                    key={category._id}
                    href={`/blog?category=${category.slug.current}`}
                    className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full hover:bg-primary/20"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            )}
            {post.tags && post.tags.length > 0 && (
              <div className="flex gap-2">
                {post.tags.map((tag, index) => (
                  <span key={index} className="text-sm text-gray-500">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {post.author && (
            <div className="flex items-center gap-4 mb-8">
              {post.author.image && (
                <div className="relative h-16 w-16 rounded-full overflow-hidden">
                  <Image
                    src={urlFor(post.author.image).width(100).height(100).url()}
                    alt={post.author.image.alt || post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <p className="font-semibold text-lg">{post.author.name}</p>
                {post.author.bio && (
                  <p className="text-sm text-gray-400">Author</p>
                )}
              </div>
            </div>
          )}

          {post.mainImage && (
            <BlogHeroImage
              src={urlFor(post.mainImage).width(1200).auto('format').url()}
              alt={post.mainImage.alt || post.title}
            />
          )}
        </header>

        {post.body && (
          <BlogPostContent
            body={post.body}
            imageUrls={buildImageUrlMap(post.body)}
          />
        )}
      </article>
    </div>
  )
}

