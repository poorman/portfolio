import { client } from '@/lib/sanity'
import { blogPostBySlugQuery, blogPostsQuery } from '@/lib/queries'
import { BlogPost } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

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

// Portable Text components for custom rendering
const portableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <div className="relative h-96 my-8 rounded-lg overflow-hidden">
        <Image
          src={urlFor(value).width(1200).height(600).url()}
          alt={value.alt || 'Blog image'}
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
            <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
              <Image
                src={urlFor(post.mainImage).width(1200).height(600).url()}
                alt={post.mainImage.alt || post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </header>

        {post.body && (
          <div className="prose-custom">
            <PortableText value={post.body} components={portableTextComponents} />
          </div>
        )}
      </article>
    </div>
  )
}

