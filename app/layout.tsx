import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CandidateVerify — Automated Employment & Education Verification',
  description: 'Streamline background checks by automatically verifying employment history, education credentials, and professional licenses for HR teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bf1c259d-a880-4aea-9340-813c09450279"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
