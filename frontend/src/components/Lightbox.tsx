'use client'

import { useEffect, useCallback } from 'react'
import Image from 'next/image'

interface LightboxImage {
    url: string
    alt: string
    caption?: string
}

interface LightboxProps {
    images: LightboxImage[]
    currentIndex: number
    isOpen: boolean
    onClose: () => void
    onNext: () => void
    onPrev: () => void
}

export default function Lightbox({
    images,
    currentIndex,
    isOpen,
    onClose,
    onNext,
    onPrev,
}: LightboxProps) {
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (!isOpen) return

            switch (e.key) {
                case 'Escape':
                    onClose()
                    break
                case 'ArrowRight':
                    onNext()
                    break
                case 'ArrowLeft':
                    onPrev()
                    break
            }
        },
        [isOpen, onClose, onNext, onPrev]
    )

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [handleKeyDown])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    if (!isOpen || images.length === 0) return null

    const currentImage = images[currentIndex]

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white transition-colors rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Close lightbox"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>

            {/* Image counter */}
            <div className="absolute top-4 left-4 z-10 text-white/80 text-sm bg-white/10 px-3 py-1 rounded-full">
                {currentIndex + 1} / {images.length}
            </div>

            {/* Previous button */}
            {images.length > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onPrev()
                    }}
                    className="absolute left-4 z-10 p-3 text-white/80 hover:text-white transition-colors rounded-full bg-white/10 hover:bg-white/20"
                    aria-label="Previous image"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
            )}

            {/* Next button */}
            {images.length > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        onNext()
                    }}
                    className="absolute right-4 z-10 p-3 text-white/80 hover:text-white transition-colors rounded-full bg-white/10 hover:bg-white/20"
                    aria-label="Next image"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            )}

            {/* Main image container */}
            <div
                className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                        src={currentImage.url}
                        alt={currentImage.alt}
                        width={1920}
                        height={1080}
                        className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                        priority
                    />
                </div>

                {/* Caption */}
                {currentImage.caption && (
                    <p className="mt-4 text-white/90 text-center max-w-2xl px-4">
                        {currentImage.caption}
                    </p>
                )}
            </div>
        </div>
    )
}
