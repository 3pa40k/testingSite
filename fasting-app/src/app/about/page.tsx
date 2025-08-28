'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Target, 
  Award, 
  Users, 
  Clock, 
  TrendingUp, 
  Shield, 
  BookOpen,
  Sparkles,
  CheckCircle
} from 'lucide-react'

export default function About() {
  const stats = [
    { number: "100K+", label: "Активных пользователей", icon: <Users className="w-6 h-6" /> },
    { number: "95%", label: "Довольных клиентов", icon: <Heart className="w-6 h-6" /> },
    { number: "4.8", label: "Рейтинг в App Store", icon: <Award className="w-6 h-6" /> },
    { number: "24/7", label: "Поддержка пользователей", icon: <Shield className="w-6 h-6" /> }
  ]

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Умные таймеры",
      description: "Персонализированные протоколы голодания с гибкой настройкой временных интервалов"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Аналитика прогресса",
      description: "Детальная статистика вашего путешествия с визуализацией достижений"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Образовательные материалы",
      description: "Научно обоснованные статьи и советы от экспертов в области здоровья"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Сообщество",
      description: "Поддержка и мотивация от единомышленников со всего мира"
    }
  ]

  const benefits = [
    "Улучшение метаболизма и снижение веса",
    "Повышение уровня энергии и ментальной ясности",
    "Нормализация уровня сахара в крови",
    "Поддержка здоровья сердечно-сосудистой системы",
    "Активация процессов клеточного обновления",
    "Улучшение качества сна"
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
              О <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">FastingPro</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Мы создали революционное приложение, которое делает интервальное голодание простым, 
              эффективным и научно обоснованным для каждого пользователя
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Наша миссия
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                FastingPro был создан с целью сделать интервальное голодание доступным и 
                эффективным для всех. Мы объединили передовые научные исследования с 
                интуитивным дизайном, чтобы помочь людям достичь своих целей в здоровье.
              </p>
              <p className="text-lg text-gray-600">
                Наша команда экспертов в области нутрициологии, медицины и технологий 
                работает над тем, чтобы предоставить вам лучший инструмент для 
                трансформации вашего образа жизни.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-r from-green-500 to-blue-600 p-1 rounded-2xl">
                <div className="bg-white p-8 rounded-2xl">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="bg-gray-50 p-4 rounded-xl mb-2">
                          <div className="text-green-600 flex justify-center mb-2">
                            {stat.icon}
                          </div>
                          <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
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
              Что делает FastingPro особенным
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Мы не просто отслеживаем время - мы предоставляем комплексное решение 
              для здорового образа жизни
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-3 rounded-xl w-fit mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Научно доказанные преимущества
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="bg-green-100 p-1 rounded-full">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl p-8 text-white">
                <Sparkles className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">
                  Результаты, которых вы достигнете
                </h3>
                <p className="text-lg opacity-90">
                  Пользователи FastingPro в среднем теряют 3-5 кг в первый месяц 
                  и отмечают значительное улучшение самочувствия уже через 2 недели 
                  регулярного использования.
                </p>
              </div>
            </motion.div>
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
              Присоединяйтесь к тысячам людей, которые уже трансформировали свою жизнь 
              с помощью FastingPro
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-200 inline-flex items-center space-x-2"
            >
              <Target className="w-5 h-5" />
              <span>Начать прямо сейчас</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}