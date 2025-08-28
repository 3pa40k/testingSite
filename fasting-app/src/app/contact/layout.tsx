import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Контакты FastingPro - Свяжитесь с нами | Поддержка 24/7',
  description: 'Нужна помощь с FastingPro? Свяжитесь с нашей службой поддержки через форму обратной связи, чат, телефон или email. Мы всегда готовы помочь!',
  keywords: 'контакты, поддержка, помощь, FastingPro, связаться, форма обратной связи, чат, телефон',
  openGraph: {
    title: 'Контакты FastingPro',
    description: 'Круглосуточная поддержка пользователей FastingPro',
    type: 'website',
  }
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}