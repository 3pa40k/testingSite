import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Цены и тарифы FastingPro - Выберите подходящий план подписки',
  description: 'Выберите идеальный план FastingPro: бесплатная версия, премиум или элитный план. Доступные цены на революционное приложение для интервального голодания.',
  keywords: 'цены, тарифы, подписка, FastingPro, план, премиум, элитный, интервальное голодание, стоимость',
  openGraph: {
    title: 'Цены FastingPro',
    description: 'Доступные планы для всех уровней пользователей интервального голодания',
    type: 'website',
  }
}

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}