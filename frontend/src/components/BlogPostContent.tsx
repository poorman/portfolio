'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Lightbox from '@/components/Lightbox'

interface ImageUrlMap {
    [key: string]: string
}

interface LightboxImage {
    url: string
    alt: string
    caption?: string
}

interface BlogPostContentProps {
    body: any[]
    imageUrls: ImageUrlMap // Pre-computed map of asset ref -> URL
}

export default function BlogPostContent({ body, imageUrls }: BlogPostContentProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    // Collect all images from the body for lightbox navigation
    const allImages = useMemo(() => {
        const images: LightboxImage[] = []
        if (!body) return images
        for (const block of body) {
            if (block._type === 'image' && block.asset) {
                const key = block.asset._ref || block.asset._id || ''
                const url = imageUrls[key]
                if (url) {
                    images.push({
                        url,
                        alt: block.alt || 'Blog image',
                        caption: block.caption,
                    })
                }
            }
        }
        return images
    }, [body, imageUrls])

    const openLightbox = (imageUrl: string) => {
        const index = allImages.findIndex((img) => img.url === imageUrl)
        if (index !== -1) {
            setCurrentImageIndex(index)
            setLightboxOpen(true)
        }
    }

    const portableTextComponents = {
        types: {
            image: ({ value }: any) => {
                const key = value.asset?._ref || value.asset?._id || ''
                const imageUrl = imageUrls[key]
                if (!imageUrl) return null
                return (
                    <div className="my-8">
                        <div
                            className="relative w-full rounded-lg overflow-hidden cursor-zoom-in group"
                            onClick={() => openLightbox(imageUrl)}
                        >
                            <Image
                                src={imageUrl}
                                alt={value.alt || 'Blog image'}
                                width={1200}
                                height={800}
                                className="w-full h-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                                style={{ maxHeight: '80vh' }}
                            />
                            {/* Hover overlay with zoom icon */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-sm rounded-full p-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                        <line x1="11" y1="8" x2="11" y2="14" />
                                        <line x1="8" y1="11" x2="14" y2="11" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        {value.caption && (
                            <p className="text-center text-sm text-gray-500 mt-3 italic">{value.caption}</p>
                        )}
                    </div>
                )
            },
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

    return (
        <>
            <div className="prose-custom">
                <PortableText value={body} components={portableTextComponents} />
            </div>

            <Lightbox
                images={allImages}
                currentIndex={currentImageIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                onNext={() => setCurrentImageIndex((prev) => (prev + 1) % allImages.length)}
                onPrev={() => setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)}
            />
        </>
    )
}
