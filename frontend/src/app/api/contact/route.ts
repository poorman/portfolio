import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Get recipient email from environment variable or use default
    const recipientEmail = process.env.CONTACT_EMAIL || 'pete.bieda@gmail.com'
    
    // Option 1: Using Resend (recommended - modern, easy to use)
    let emailSent = false
    let emailError: string | null = null
    
    if (process.env.RESEND_API_KEY) {
      try {
        // Use require for Node.js API routes - this avoids webpack bundling issues
        // @ts-ignore - require is available in Node.js runtime
        const { Resend } = require('resend')
        const resend = new Resend(process.env.RESEND_API_KEY)
        
          // Escape HTML to prevent XSS and ensure proper formatting
          const escapeHtml = (text: string) => {
            return text
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;')
          }
          
          const safeName = escapeHtml(name)
          const safeEmail = escapeHtml(email)
          const safeSubject = escapeHtml(subject)
          const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')
          
          // Plain text version for better deliverability
          const plainText = `New Contact Form Submission

From: ${name}
Email: ${email}

Subject: ${subject}

Message:
${message}

---
This email was sent from the contact form at pbieda.com
You can reply directly to this email to respond to ${name}.`
          
          const result = await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: recipientEmail,
            replyTo: email,
            subject: `Contact Form: ${subject}`,
            text: plainText,
            html: `
              <!DOCTYPE html>
              <html>
              <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
              </head>
              <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
                <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5; padding: 20px;">
                  <tr>
                    <td align="center">
                      <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <!-- Header -->
                        <tr>
                          <td style="padding: 30px 40px 20px; background-color: #667eea; border-radius: 8px 8px 0 0;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 600;">New Contact Form Submission</h1>
                          </td>
                        </tr>
                        
                        <!-- Content -->
                        <tr>
                          <td style="padding: 30px 40px;">
                            <!-- From Section -->
                            <div style="margin-bottom: 25px; padding-bottom: 20px; border-bottom: 1px solid #e5e5e5;">
                              <p style="margin: 0 0 8px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">From</p>
                              <p style="margin: 0; color: #333333; font-size: 16px; font-weight: 500;">${safeName}</p>
                              <p style="margin: 4px 0 0 0; color: #666666; font-size: 14px;">${safeEmail}</p>
                            </div>
                            
                            <!-- Subject Section -->
                            <div style="margin-bottom: 25px; padding-bottom: 20px; border-bottom: 1px solid #e5e5e5;">
                              <p style="margin: 0 0 8px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Subject</p>
                              <p style="margin: 0; color: #333333; font-size: 16px;">${safeSubject}</p>
                            </div>
                            
                            <!-- Message Section -->
                            <div>
                              <p style="margin: 0 0 12px 0; color: #666666; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Message</p>
                              <div style="background-color: #f9f9f9; padding: 20px; border-radius: 6px; border-left: 4px solid #667eea;">
                                <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.6;">${safeMessage}</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                        
                        <!-- Footer -->
                        <tr>
                          <td style="padding: 20px 40px; background-color: #f9f9f9; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e5e5;">
                            <p style="margin: 0; color: #999999; font-size: 12px; text-align: center;">
                              This email was sent from the contact form at pbieda.com
                            </p>
                            <p style="margin: 12px 0 0 0; color: #666666; font-size: 13px; text-align: center;">
                              You can reply directly to this email to respond to ${safeName}
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </body>
              </html>
            `,
          })
        
        if (result.error) {
          emailError = `Resend API error: ${JSON.stringify(result.error)}`
          console.error('Resend API error:', result.error)
        } else {
          console.log('Email sent successfully via Resend:', result.data)
          emailSent = true
        }
      } catch (error: any) {
        // If resend module is not available, just log and continue
        if (error?.code === 'MODULE_NOT_FOUND' || error?.message?.includes("Can't resolve") || error?.message?.includes("Cannot find module")) {
          emailError = 'Resend package not available. Install with: npm install resend'
          console.warn('Resend package not available. Install with: npm install resend')
        } else {
          emailError = `Error sending email: ${error?.message || error}`
          console.error('Error sending email via Resend:', error?.message || error)
        }
        // Continue to fallback logging
      }
    } else {
      emailError = 'RESEND_API_KEY not set in environment variables'
      console.log('RESEND_API_KEY not set, skipping email send')
    }
   

    // Option 2: Using Nodemailer with SMTP (works with Gmail, Outlook, etc.)
    // Uncomment and configure if you want to use SMTP
    /*
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const nodemailer = await import('nodemailer')
      
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"${name}" <${process.env.SMTP_USER}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      })
    }
    */

    // Option 3: Send to external API/webhook (e.g., Formspree, Web3Forms, etc.)
    // Uncomment and configure if you want to use a third-party service
    /*
    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      })
    }
    */

    // Log the submission (you'll see it in server logs)
    console.log('Contact form submission:', {
      name,
      email,
      subject,
      message,
      emailSent,
      emailError,
      timestamp: new Date().toISOString(),
    })

    // Return response with email status
    if (emailSent) {
      return NextResponse.json(
        { 
          message: 'Message sent successfully!',
          emailSent: true
        },
        { status: 200 }
      )
    } else {
      // Still return success, but include warning about email
      return NextResponse.json(
        { 
          message: 'Message received! However, email notification failed.',
          emailSent: false,
          emailError: emailError || 'Email service not configured',
          note: 'Your message has been logged. Please check server logs or configure email service.'
        },
        { status: 200 }
      )
    }
  } catch (error: any) {
    console.error('Error sending contact form:', error)
    const errorMessage = error?.message || 'Failed to send message. Please try again later.'
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}

