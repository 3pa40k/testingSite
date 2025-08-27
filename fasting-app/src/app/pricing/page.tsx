'use client'

import { motion } from 'framer-motion'
import { 
  CheckCircle, 
  Star, 
  Crown, 
  Sparkles, 
  Users,
  Clock,
  BarChart3,
  Heart,
  Shield,
  Smartphone,
  Headphones
} from 'lucide-react'
import { useState } from 'react'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Базовый",
      description: "Для начинающих",
      monthlyPrice: 0,
      annualPrice: 0,
      icon: <Clock className="w-6 h-6" />,
      color: "from-gray-400 to-gray-600",
      features: [
        "Основные таймеры голодания",
        "Трекинг веса",
        "Базовая статистика",
        "Уведомления",
        "Доступ к сообществу"
      ],
      limitations: [
        "Ограниченные протоколы",
        "Базовая аналитика"
      ]
    },
    {
      name: "Премиум",
      description: "Самый популярный",
      monthlyPrice: 599,
      annualPrice: 4999,
      icon: <Star className="w-6 h-6" />,
      color: "from-green-500 to-blue-600",
      popular: true,
      features: [
        "Все функции базового плана",
        "Персонализированные протоколы",
        "Детальная аналитика",
        "Планировщик питания",
        "Экспорт данных",
        "Интеграция с Apple Health/Google Fit",
        "Приоритетная поддержка"
      ]
    },
    {
      name: "Элитный",
      description: "Для профессионалов",
      monthlyPrice: 1299,
      annualPrice: 9999,
      icon: <Crown className="w-6 h-6" />,
      color: "from-purple-500 to-pink-600",
      features: [
        "Все функции премиум плана",
        "ИИ-помощник и рекомендации",
        "Персональный коуч",
        "Расширенные биометрические данные",
        "Индивидуальные планы питания",
        "Телемедицинские консультации",
        "Круглосуточная поддержка",
        "Эксклюзивные материалы"
      ]
    }
  ]

  const features = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Мобильное приложение",
      description: "iOS и Android приложения с синхронизацией данных"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Продвинутая аналитика",
      description: "Детальные отчеты о вашем прогрессе и здоровье"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Активное сообщество",
      description: "Поддержка и мотивация от 100,000+ пользователей"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Безопасность данных",
      description: "Полная конфиденциальность и защита ваших данных"
    }
  ]

  const testimonials = [
    {
      name: "Анна Петрова",
      role: "Фитнес-тренер",
      image: "AP",
      rating: 5,
      text: "FastingPro кардинально изменил мой подход к здоровью. За 3 месяца я сбросила 12 кг и чувствую себя прекрасно!"
    },
    {
      name: "Михаил Иванов",
      role: "IT-специалист",
      image: "МИ",
      rating: 5,
      text: "Как человек, работающий в офисе, я искал простой способ контролировать вес. FastingPro — идеальное решение!"
    },
    {
      name: "Елена Сидорова",
      role: "Врач-эндокринолог",
      image: "ЕС",
      rating: 5,
      text: "Рекомендую FastingPro своим пациентам. Научный подход и удобный интерфейс делают его незаменимым инструментом."
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Выберите свой <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">план</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Инвестируйте в своё здоровье с планами, которые подходят именно вам
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-12">
              <span className={`text-lg ${!isAnnual ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
                Месячная подписка
              </span>
              <motion.button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative w-16 h-8 rounded-full transition-colors duration-200 ${
                  isAnnual ? 'bg-green-500' : 'bg-gray-300'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
                  animate={{ x: isAnnual ? 32 : 0 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
              <span className={`text-lg ${isAnnual ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
                Годовая подписка
              </span>
              {isAnnual && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Скидка 30%
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl ${
                  plan.popular 
                    ? 'bg-white border-2 border-green-500 shadow-2xl scale-105' 
                    : 'bg-white border border-gray-200 shadow-lg'
                } p-8 hover:shadow-xl transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Популярный выбор
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`bg-gradient-to-r ${plan.color} text-white p-3 rounded-xl w-fit mx-auto mb-4`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">
                      {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-500 ml-1">₽</span>
                  </div>
                  <p className="text-gray-500 mt-2">
                    {plan.monthlyPrice === 0 ? 'Навсегда бесплатно' : (isAnnual ? 'в год' : 'в месяц')}
                  </p>
                  {isAnnual && plan.monthlyPrice > 0 && (
                    <p className="text-sm text-green-600 mt-1">
                      Экономия {((plan.monthlyPrice * 12) - plan.annualPrice).toLocaleString()}₽ в год
                    </p>
                  )}
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations && plan.limitations.map((limitation, limitIndex) => (
                    <div key={limitIndex} className="flex items-center opacity-50">
                      <CheckCircle className="w-5 h-5 text-gray-400 mr-3" />
                      <span className="text-gray-500">{limitation}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.monthlyPrice === 0 ? 'Начать бесплатно' : 'Выбрать план'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Что входит во все планы
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Базовые возможности, которые получают все пользователи FastingPro
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-3 rounded-xl w-fit mx-auto mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Отзывы наших пользователей
            </h2>
            <p className="text-xl text-gray-600">
              Более 100,000 довольных пользователей по всему миру
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Часто задаваемые вопросы
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "Можно ли отменить подписку в любое время?",
                answer: "Да, вы можете отменить подписку в любое время через настройки аккаунта или связавшись с поддержкой."
              },
              {
                question: "Есть ли бесплатная пробная версия?",
                answer: "Да, мы предлагаем 7-дневную бесплатную пробную версию премиум плана для всех новых пользователей."
              },
              {
                question: "Работает ли приложение без интернета?",
                answer: "Основные функции таймера работают офлайн. Для синхронизации данных и доступа к расширенным функциям требуется интернет."
              },
              {
                question: "Какие способы оплаты вы принимаете?",
                answer: "Мы принимаем все основные банковские карты, Apple Pay, Google Pay и другие популярные способы оплаты."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Готовы начать своё путешествие?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Присоединяйтесь к тысячам людей, которые уже трансформировали свою жизнь с FastingPro
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-200 inline-flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Начать бесплатную пробную версию</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}