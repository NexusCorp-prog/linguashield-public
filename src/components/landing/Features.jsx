import { useTranslation } from 'react-i18next'

const features = [
  { key: 'privacy', icon: '🔒' },
  { key: 'multi', icon: '🌍' },
  { key: 'speed', icon: '⚡' },
  { key: 'price', icon: '💰' },
]

export default function Features() {
  const { t } = useTranslation()
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t('features.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.key} className="text-center p-6">
              <span className="text-4xl">{f.icon}</span>
              <h3 className="text-xl font-semibold mt-4">{t(features.${f.key}.name)}</h3>
              <p className="text-gray-600 mt-2">{t(features.${f.key}.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}