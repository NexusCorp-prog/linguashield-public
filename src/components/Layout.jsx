import { useTranslation } from 'react-i18next'
import { useApp } from '../context/AppContext'

export default function Layout({ children }) {
  const { t } = useTranslation()
  const { user, logout, darkMode, setDarkMode } = useApp()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🛡️</span>
            <div>
              <h1 className="text-xl font-bold dark:text-white">{t('app.title')}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('app.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-xl"
              title={darkMode ? 'Modo claro' : 'Modo oscuro'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            {user && (
              <>
                <span className="text-sm text-gray-600 dark:text-gray-300">{user.email}<Link to="/profile" className="text-sm text-blue-600 hover:underline">Perfil</Link></span>
                <button
                  onClick={logout}
                  className="text-sm text-red-600 hover:underline"
                >
                  Salir
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}