import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BetIntelligence — Analyse IA de Paris Sportifs',
  description: 'Plateforme professionnelle d\'analyse prédictive de matches de football. Probabilités IA, scores probables, paris recommandés avec Kelly Criterion et Expected Value.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
