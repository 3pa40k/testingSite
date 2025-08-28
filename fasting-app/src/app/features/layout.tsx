import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Возможности FastingPro - Полный набор функций для интервального голодания',
  description: 'Изучите все возможности FastingPro: умные таймеры, детальную аналитику, ИИ-помощника, планировщик питания и многое другое для успешного интервального голодания.',
  keywords: 'возможности, функции, FastingPro, умные таймеры, аналитика, ИИ-помощник, планировщик питания, интервальное голодание',
  openGraph: {
    title: 'Возможности FastingPro',
    description: 'Полный набор инновационных функций для успешного интервального голодания',
    type: 'website',
  }
}

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}