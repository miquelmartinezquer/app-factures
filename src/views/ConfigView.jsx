import { useTranslation } from "../i18n/useTranslation.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { useEmpresaConfig } from "../context/EmpresaConfigContext.jsx";

export default function ConfigView({ currentUser, onBackToMenu, onLogout }) {
  const { t } = useTranslation();
  const {
    nombre, nif, direccion, poblacion, codigoPostal, telefono, email, web, logo, mostrarEnPresupuestos,
    updateField, handleLogoChange, setMostrarEmpresa, resetConfig
  } = useEmpresaConfig();

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      {/* Header con navegación */}
      <div className="max-w-4xl mx-auto mb-6 bg-white shadow-sm rounded-xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToMenu}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <span>←</span>
            {t('system.backToMenu')}
          </button>
          <h1 className="text-2xl font-bold text-gray-800">⚙️ {t('menu.config.title')}</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{currentUser?.username} ({currentUser?.role})</span>
          <button
            onClick={onLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            {t('system.logout')}
          </button>
        </div>
      </div>

      {/* Contenido de configuración */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Configuración de Empresa */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                � Configuración de Empresa
              </h2>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mostrarEnPresupuestos}
                  onChange={(e) => setMostrarEmpresa(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-gray-600">Mostrar en presupuestos</span>
              </label>
            </div>
            
            <p className="text-gray-600 mb-6">
              Configure los datos de su empresa. Esta información se aplicará automáticamente a todos los presupuestos.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre de la empresa */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">
                  Nombre de la Empresa *
                </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => updateField('nombre', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Mi Empresa S.L."
                />
              </div>

              {/* NIF */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  NIF/CIF
                </label>
                <input
                  type="text"
                  value={nif}
                  onChange={(e) => updateField('nif', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: B12345678"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={telefono}
                  onChange={(e) => updateField('telefono', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: +34 93 123 45 67"
                />
              </div>

              {/* Dirección */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  value={direccion}
                  onChange={(e) => updateField('direccion', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Carrer de la Innovació, 15"
                />
              </div>

              {/* Población */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Población
                </label>
                <input
                  type="text"
                  value={poblacion}
                  onChange={(e) => updateField('poblacion', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Barcelona"
                />
              </div>

              {/* Código Postal */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Código Postal
                </label>
                <input
                  type="text"
                  value={codigoPostal}
                  onChange={(e) => updateField('codigoPostal', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: 08001"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: info@miempresa.com"
                />
              </div>

              {/* Web */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Página Web
                </label>
                <input
                  type="url"
                  value={web}
                  onChange={(e) => updateField('web', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: https://www.miempresa.com"
                />
              </div>

              {/* Logo */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">
                  Logo de la Empresa
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {logo && (
                  <div className="mt-3 flex items-center gap-3">
                    <img src={logo} alt="Logo preview" className="w-16 h-16 object-contain border rounded" />
                    <button
                      onClick={() => updateField('logo', null)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      🗑️ Eliminar logo
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3 mt-6 pt-6 border-t">
              <button
                onClick={() => {
                  if (confirm('¿Estás seguro de que quieres resetear toda la configuración?')) {
                    resetConfig();
                  }
                }}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                🔄 Resetear Configuración
              </button>
              <div className="flex-1"></div>
              <div className="text-sm text-gray-500 flex items-center">
                ✅ Los cambios se guardan automáticamente
              </div>
            </div>
          </div>

          {/* Panel lateral */}
          <div className="space-y-6">
            {/* Configuración de idioma */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                🌐 {t('config.language.title')}
              </h2>
              <p className="text-gray-600 mb-4">{t('config.language.description')}</p>
              
              <div className="mt-4">
                <LanguageSelector position="relative" showLabel={false} showText={true} className="w-full" />
              </div>
            </div>

            {/* Información del usuario */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                👤 Información del Usuario
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-600">Usuario:</span>
                  <span className="ml-2 font-medium">{currentUser?.username}</span>
                </div>
                <div>
                  <span className="text-gray-600">Rol:</span>
                  <span className="ml-2 font-medium">{currentUser?.role}</span>
                </div>
                <div>
                  <span className="text-gray-600">Último acceso:</span>
                  <span className="ml-2 font-medium">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Vista previa */}
            {nombre && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">
                  👁️ Display de datos en presupuestos/facturas
                </h3>
                <div className="bg-indigo-50 rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-indigo-700 mb-2 text-sm">
                    Empresa
                  </h4>
                  <p className="text-xs"><strong>Nombre:</strong> {nombre || '-'}</p>
                  <p className="text-xs"><strong>NIF:</strong> {nif || '-'}</p>
                  <p className="text-xs"><strong>Dirección:</strong> {`${direccion}${poblacion ? ', ' + poblacion : ''}${codigoPostal ? ' ' + codigoPostal : ''}`.trim() || '-'}</p>
                  <p className="text-xs"><strong>Teléfono:</strong> {telefono || '-'}</p>
                </div>
                <div className="text-xs text-blue-600 mt-2">
                  Así aparecerá en los documentos cuando esté activado
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}