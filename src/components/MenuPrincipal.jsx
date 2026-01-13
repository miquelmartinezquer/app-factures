import { useTranslation } from "../i18n/useTranslation.jsx";

export default function MenuPrincipal({ currentUser, onNavigate, onLogout }) {
  const { t } = useTranslation();

  const menuOptions = [
    {
      id: 'presupuestos',
      icon: '📋',
      title: t('menu.budgets.title'),
      description: t('menu.budgets.description'),
      color: 'bg-blue-600 hover:bg-blue-700',
      available: true
    },
    {
      id: 'clientes',
      icon: '👥',
      title: t('menu.clients.title'),
      description: t('menu.clients.description'),
      color: 'bg-green-600 hover:bg-green-700',
      available: true
    },
    {
      id: 'facturas',
      icon: '🧾',
      title: t('menu.invoices.title'),
      description: t('menu.invoices.description'),
      color: 'bg-purple-600 hover:bg-purple-700',
      available: false
    },
    {
      id: 'config',
      icon: '⚙️',
      title: t('menu.config.title'),
      description: t('menu.config.description'),
      color: 'bg-gray-600 hover:bg-gray-700',
      available: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 bg-white shadow-sm rounded-xl p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">🏗️ {t('system.title')}</h1>
            <p className="text-gray-600 mt-1">{t('system.welcome')}, <span className="font-semibold text-blue-600">{currentUser?.username}</span> ({currentUser?.role})</p>
          </div>
          <button
            onClick={onLogout}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 flex items-center gap-2 transition-colors"
          >
            <span>🚪</span>
            {t('system.logout')}
          </button>
        </div>
      </div>

      {/* Menú de opciones */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t('system.selectOption')}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => option.available && onNavigate(option.id)}
              className={`relative p-6 rounded-xl shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                option.available 
                  ? `${option.color} text-white` 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {!option.available && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-xs px-2 py-1 rounded-full text-white font-semibold">
                  {t('system.comingSoon')}
                </div>
              )}
              
              <div className="text-center">
                <div className="text-4xl mb-3">{option.icon}</div>
                <h3 className="text-xl font-bold mb-2">{option.title}</h3>
                <p className={`text-sm ${option.available ? 'text-blue-100' : 'text-gray-400'}`}>
                  {option.description}
                </p>
              </div>

              {option.available && (
                <div className="mt-4 text-center">
                  <span className="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
                    {t('system.clickToAccess')} →
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Información adicional */}
        <div className="mt-12 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">📊 {t('system.systemStatus')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {menuOptions.filter(option => option.available).length}
              </div>
              <div className="text-sm text-gray-600">{t('system.activeModules')}</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {menuOptions.filter(option => !option.available).length}
              </div>
              <div className="text-sm text-gray-600">{t('system.inDevelopment')}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{currentUser?.role}</div>
              <div className="text-sm text-gray-600">{t('system.accessLevel')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}