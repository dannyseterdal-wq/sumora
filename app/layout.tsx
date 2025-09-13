import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sumora – finn restplasser og smarte pakkereiser',
  description: 'Sumora finner ekte siste‑liten‑deals og foreslår komplette turer innenfor budsjettet ditt.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  )
}
