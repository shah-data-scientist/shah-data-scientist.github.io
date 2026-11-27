import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shahul SHAIK — Senior IT Audit & AI Governance Expert',
  description:
    'Portfolio of Shahul SHAIK — IT Audit & AI Governance expert. CISA (ISACA, 2025) · AAIA™ Advanced in AI Audit (ISACA, 2026). Master\'s-level qualification (RNCP Level 7) in Data Science & Machine Learning, OpenClassrooms, 2026. 9 end-to-end AI/ML projects.',
  keywords: [
    'IT Audit',
    'AI Governance',
    'AI Audit',
    'CISA',
    'AAIA',
    'ISACA',
    'SAP GRC',
    'EU AI Act',
    'Data Scientist',
    'Machine Learning',
    'LLM',
    'RAG',
  ],
  authors: [{ name: 'Shahul SHAIK' }],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Shahul SHAIK — Senior IT Audit & AI Governance Expert',
    description: 'IT Audit & AI Governance expert — CISA (ISACA, 2025) · AAIA™ Advanced in AI Audit (ISACA, 2026) · Master\'s-level qualification (RNCP Level 7) in Data Science & Machine Learning, OpenClassrooms, 2026 — 9 end-to-end AI/ML projects from data pipeline to deployable system.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Content-Security-Policy" content="frame-ancestors 'none'" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
