# Email Setup for Contact Form

The contact form is now connected to `/api/contact` route. Currently, it only logs submissions to the server console. To actually send emails, choose one of the following options:

## Option 1: Resend (Recommended - Easiest)

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to your `.env` file:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   CONTACT_EMAIL=your-email@example.com
   ```
4. Uncomment the Resend code block in `/api/contact/route.ts`
5. Install Resend: `npm install resend`
6. Verify your domain in Resend dashboard

## Option 2: SMTP (Gmail, Outlook, etc.)

1. Add to your `.env` file:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   CONTACT_EMAIL=your-email@example.com
   ```
2. Uncomment the Nodemailer code block in `/api/contact/route.ts`
3. Install Nodemailer: `npm install nodemailer @types/nodemailer`

**Note for Gmail:** You'll need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password.

## Option 3: Third-party Service (Formspree, Web3Forms, etc.)

1. Sign up for a service like [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com)
2. Get your webhook URL
3. Add to your `.env` file:
   ```
   CONTACT_WEBHOOK_URL=https://formspree.io/f/xxxxxxxxx
   ```
4. Uncomment the webhook code block in `/api/contact/route.ts`

## Current Status

Right now, the form:
- ✅ Validates all fields
- ✅ Sends data to `/api/contact` endpoint
- ✅ Shows success/error messages
- ⚠️ Only logs to console (emails not sent yet)

To enable actual email sending, follow one of the options above and uncomment the corresponding code in `/api/contact/route.ts`.

