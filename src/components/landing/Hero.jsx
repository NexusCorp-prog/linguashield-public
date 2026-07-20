import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Hero() {
  const { t } = useTranslation()
  return (
    <section className="text-center py-20 px-4">
      <h1 className="text-5xl font-extrabold mb-4">{t('app.title')}</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        {t('app.subtitle')}
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/app" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
          {t('hero.cta_demo')}
        </Link>
        <a href="#pricing" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300">
          {t('hero.cta_pricing')}
        </a>
      </div>
    </section>
  )
}