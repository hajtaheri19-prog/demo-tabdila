import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: {
    default: 'Sokhanvar | AI-Powered Phrase Translator',
    template: '%s | Sokhanvar'
  },
  description: 'Translate English to Persian (Farsi) and vice versa with contextual examples, powered by generative AI. Natural, accurate, and easy to use.',
  keywords: [
    'Sokhanvar',
    'translator',
    'translation',
    'English to Persian',
    'Persian to English',
    'Farsi translator',
    'AI translator',
    'phrase translation',
    'سخنور',
    'ترجمه',
    'مترجم',
    'انگلیسی به فارسی',
    'فارسی به انگلیسی',
    'ترجمه با هوش مصنوعی'
  ],
  authors: [{ name: 'Sokhanvar' }],
  creator: 'Sokhanvar',
  publisher: 'Sokhanvar',
  metadataBase: new URL('https://sokhanvar.ai'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sokhanvar.ai',
    siteName: 'Sokhanvar',
    title: 'Sokhanvar | AI-Powered Phrase Translator',
    description: 'Translate English to Persian (Farsi) and vice versa with contextual examples.',
    images: [
      {
        url: '/lo.png', 
        width: 1200,
        height: 630,
        alt: 'Sokhanvar Logo',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sokhanvar | AI-Powered Phrase Translator',
    description: 'Translate English to Persian (Farsi) and vice versa with contextual examples.',
    images: ['/lo.png'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5EEFF' },
    { media: '(prefers-color-scheme: dark)', color: '#201928' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Belleza&display=swap" rel="stylesheet" />
        <link rel="icon" href="/lo.png" type="image/png" />
      </head>
      <body className={'font-body'}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <div className="gradient-bg antialiased min-h-screen">
                {children}
                <Toaster />
            </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
