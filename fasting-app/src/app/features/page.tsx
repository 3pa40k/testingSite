'use client'

import { motion } from 'framer-motion'
import { 
  Clock, 
  BarChart3, 
  Users, 
  Bell, 
  Heart, 
  Brain,
  Smartphone,
  Calendar,
  Target,
  Zap,
  Shield,
  BookOpen,
  Trophy,
  TrendingUp,
  Sparkles,
  CheckCircle2
} from 'lucide-react'

export default function Features() {
  const coreFeatures = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Умные таймеры",
      description: "Персонализированные протоколы интервального голодания",
      details: [
        "16:8, 18:6, 20:4 и кастомные протоколы",
        "Гибкая настройка времени начала и окончания",
        "Автоматическая синхронизация с часовым поясом",
        "Визуальный индикатор прогресса"
      ]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Детальная аналитика",
      description: "Комплексное отслеживание вашего прогресса",
      details: [
        "Еженедельные и месячные отчеты",
        "Графики веса и композиции тела",
        "Трекинг настроения и энергии",
        "Экспорт данных в различных форматах"
      ]
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "Умные уведомления",
      description: "Персонализированные напоминания и мотивация",
      details: [
        "Напоминания о начале и окончании голодания",
        "Мотивационные сообщения",
        "Советы по питанию и здоровью",
        "Настраиваемые звуки и вибрация"
      ]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Сообщество",
      description: "Поддержка и мотивация от единомышленников",
      details: [
        "Форум пользователей с экспертами",
        "Челленджи и групповые цели",
        "Обмен опытом и рецептами",
        "Система рейтингов и достижений"
      ]
    }
  ]

  const advancedFeatures = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Мониторинг здоровья",
      description: "Интеграция с Apple Health и Google Fit"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "ИИ-помощник",
      description: "Персонализированные рекомендации на основе ваших данных"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Планировщик питания",
      description: "Составление меню с учетом протокола голодания"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Постановка целей",
      description: "Краткосрочные и долгосрочные цели с трекингом"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Безопасность данных",
      description: "Шифрование и конфиденциальность ваших данных"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Обучающие материалы",
      description: "Научные статьи и видео от экспертов"
    }
  ]

  const benefits = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Повышение энергии",
      description: "Почувствуйте прилив сил уже через неделю использования"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "Улучшение метаболизма",
      description: "Научно доказанное ускорение обмена веществ"
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-500" />,
      title: "Ментальная ясность",
      description: "Улучшение концентрации и когнитивных функций"
    },
    {
      icon: <Trophy className="w-8 h-8 text-blue-500" />,
      title: "Достижение целей",
      description: "95% пользователей достигают поставленных целей"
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
              Возможности <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">FastingPro</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Полный набор инструментов для успешного интервального голодания 
              и трансформации вашего образа жизни
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Features */}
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
              Основные возможности
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Всё, что вам нужно для успешного интервального голодания в одном приложении
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {coreFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-3 rounded-xl">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-gray-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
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
              Продвинутые функции
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Инновационные технологии для максимальной эффективности
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advancedFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-2 rounded-lg w-fit mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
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
              Результаты, которых вы достигнете
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Научно доказанные преимущества интервального голодания с FastingPro
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gray-50 p-6 rounded-2xl mb-4">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Увидьте FastingPro в действии
              </h2>
              <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
                Интуитивный интерфейс, который делает интервальное голодание простым и увлекательным
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white/20 p-4 rounded-xl">
                    <Smartphone className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Мобильное приложение</p>
                  </div>
                  <div className="bg-white/20 p-4 rounded-xl">
                    <Sparkles className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Современный дизайн</p>
                  </div>
                  <div className="bg-white/20 p-4 rounded-xl">
                    <Zap className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Быстрая работа</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Готовы испытать все возможности?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Начните бесплатную пробную версию и откройте для себя все преимущества FastingPro
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-200 inline-flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Скачать FastingPro</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}