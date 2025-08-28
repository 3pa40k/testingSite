'use client'

import { motion } from 'framer-motion'
import { Clock, Star, Users, Zap, Download, ArrowRight, PlayCircle, CheckCircle } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Гибкие протоколы",
      description: "16:8, 18:6, 20:4 и другие популярные методы интервального голодания"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Быстрые результаты",
      description: "Научно доказанная эффективность уже через 2 недели использования"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Сообщество",
      description: "Более 100,000+ пользователей достигли своих целей с FastingPro"
    }
  ]

  const stats = [
    { number: "100K+", label: "Активных пользователей" },
    { number: "95%", label: "Довольных клиентов" },
    { number: "4.8", label: "Рейтинг в App Store" }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/hero-image.png"
            alt="Intermittent fasting lifestyle"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Революция в
                <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent"> интервальном голодании</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Достигайте ваших целей в здоровье и фитнесе с самым передовым приложением для интервального голодания
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center space-x-2 hover:shadow-xl transition-all duration-200"
              >
                <Download className="w-5 h-5" />
                <span>Скачать бесплатно</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center space-x-2 hover:border-green-500 hover:text-green-600 transition-all duration-200"
              >
                <PlayCircle className="w-5 h-5" />
                <span>Посмотреть демо</span>
              </motion.button>
            </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <Image
                src="/healthy-lifestyle.png"
                alt="Healthy lifestyle illustration"
                width={500}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-white/80 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute top-10 right-10 opacity-5">
          <Image
            src="/community.png"
            alt="Community background"
            width={400}
            height={400}
            className="rounded-full"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Почему выбирают FastingPro?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Мы объединили передовые технологии с научными исследованиями, чтобы создать идеальное решение для интервального голодания
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-3 rounded-xl w-fit mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Простота в использовании
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Интуитивный интерфейс, который делает интервальное голодание доступным для каждого
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-green-500 to-blue-600 p-1 rounded-3xl inline-block">
              <div className="bg-white p-8 rounded-3xl">
                <Image
                  src="/app-preview.png"
                  alt="FastingPro app preview"
                  width={300}
                  height={600}
                  className="mx-auto rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </motion.div>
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
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Начните свой путь к здоровью уже сегодня
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Присоединяйтесь к тысячам людей, которые уже изменили свою жизнь с FastingPro
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-200 inline-flex items-center space-x-2"
            >
              <span>Скачать FastingPro</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
