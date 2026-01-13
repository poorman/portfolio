import { revalidatePath, revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret
    const secret = request.nextUrl.searchParams.get('secret')
    const webhookSecret = process.env.SANITY_WEBHOOK_SECRET

    if (!webhookSecret || secret !== webhookSecret) {
      return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
    }

    // Parse the request body
    const body = await request.json()
    
    // Get the document type from the webhook payload
    const documentType = body._type

    // Revalidate based on document type
    switch (documentType) {
      case 'blogPost':
        revalidatePath('/blog')
        revalidatePath('/blog/[slug]', 'page')
        revalidatePath('/')
        break
      case 'project':
        revalidatePath('/projects')
        revalidatePath('/projects/[slug]', 'page')
        revalidatePath('/')
        break
      case 'profile':
      case 'experience':
      case 'skill':
        revalidatePath('/about')
        revalidatePath('/')
        break
      case 'testimonial':
        revalidatePath('/')
        break
      default:
        // Revalidate all pages if document type is unknown
        revalidatePath('/')
        revalidatePath('/about')
        revalidatePath('/projects')
        revalidatePath('/blog')
    }

    return NextResponse.json({ 
      revalidated: true, 
      now: Date.now(),
      documentType 
    })
  } catch (err) {
    console.error('Revalidation error:', err)
    return NextResponse.json(
      { message: 'Error revalidating', error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// Handle GET requests (for testing)
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Revalidation endpoint is working. Use POST with webhook secret.',
    usage: 'POST /api/revalidate?secret=YOUR_SECRET'
  })
}

