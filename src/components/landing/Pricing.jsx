import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const plans = [
{ key: 'legal', price: '$29/mes' },
{ key: 'devsec', price: '$99/mes' },
{ key: 'legalpro', price: '$199/mes' },
]

export default function Pricing() {
const { t } = useTranslation()
return (
<section id="pricing" className="py-16 bg-gray-50">
    <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">{t('pricing.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
            <div key={plan.key} className="bg-white rounded-xl p-8 shadow text-center">
                <h3 className="text-2xl font-bold">{t(pricing.${plan.key}.name)}</h3>
                <p className="text-4xl font-extrabold my-4">{plan.price}</p>
                <ul className="text-left text-gray-600 mb-6 space-y-2">
                    {t(pricing.${plan.key}.features, { returnObjects: true }).map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">✅ {feat}</li>
                    ))}
                </ul>
                <Link to="/app"
                    className="bg-blue-600 text-white w-full py-2 rounded-lg block text-center hover:bg-blue-700">
                {t('pricing.cta')}
                </Link>
            </div>
            ))}
        </div>
    </div>
</section>
)
}