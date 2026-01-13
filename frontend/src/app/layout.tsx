import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Peter Bieda - Senior Application Developer',
  description: 'Portfolio and blog of a Senior Application Developer specializing in high-frequency trading systems and full-stack development',
  keywords: ['developer', 'portfolio', 'high-frequency trading', 'full-stack', 'senior developer'],
  authors: [{ name: 'PBieda' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pbieda.com',
    title: 'Peter Bieda - Senior Application Developer',
    description: 'Portfolio and blog of a Senior Application Developer',
    siteName: 'PBieda Portfolio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
        
        {/* Statcounter Code for PBIEDA https://pbieda.com */}
        <Script id="statcounter-config" strategy="afterInteractive">
          {`
            var sc_project=13188344; 
            var sc_invisible=1; 
            var sc_security="37be4ae4";
          `}
        </Script>
        <Script
          src="https://www.statcounter.com/counter/counter.js"
          strategy="afterInteractive"
        />
        <noscript>
          <div className="statcounter">
            <a 
              title="real time web analytics" 
              href="https://statcounter.com/"
              target="_blank"
              rel="noreferrer"
            >
              <img 
                className="statcounter"
                src="https://c.statcounter.com/13188344/0/37be4ae4/1/"
                alt="real time web analytics"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>
        </noscript>
        {/* End of Statcounter Code */}
      </body>
    </html>
  )
}

