import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'О приложении FastingPro - Революция в интервальном голодании',
  description: 'Узнайте о FastingPro - научно обоснованном приложении для интервального голодания с персонализированными протоколами и детальной аналитикой.',
  keywords: 'о приложении, FastingPro, интервальное голодание, здоровье, миссия, команда',
  openGraph: {
    title: 'О приложении FastingPro',
    description: 'Революционное приложение для интервального голодания с научным подходом',
    type: 'website',
  }
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}