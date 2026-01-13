import { useTranslation } from "../i18n/useTranslation.jsx";
import PresupuestoPreview from "./PresupuestoPreview.jsx";

export default function EmailPopup({ 
  emailData, 
  setEmailData, 
  enviandoEmail, 
  onSend, 
  onClose,
  // Props para el preview
  titulo,
  numero,
  fecha,
  logo,
  empresa,
  cliente,
  trabajos,
  iva,
  subtotal,
  ivaAmount,
  total
}) {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4 text-gray-800">📧 {t('budgets.email.title')}</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulario de email */}
          <div className="space-y-4">
            {/* Información del cliente */}
            {cliente && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <h4 className="font-semibold text-blue-800 mb-1">👤 Cliente seleccionado:</h4>
                <p className="text-sm text-blue-700">
                  <strong>{cliente.nombre}</strong>
                  {cliente.email && (
                    <span className="block text-xs">📧 {cliente.email}</span>
                  )}
                </p>
              </div>
            )}
            
            <div>
              <label className="block text-gray-700 mb-2">{t('budgets.email.to')} *</label>
              <input
                type="email"
                placeholder={cliente?.email || t('budgets.email.placeholders.to')}
                value={emailData.to}
                onChange={(e) => setEmailData({ ...emailData, to: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                required
              />
              {cliente?.email && emailData.to !== cliente.email && (
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-gray-500">
                    💡 Sugerencia: usar email del cliente: {cliente.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEmailData({ ...emailData, to: cliente.email })}
                    className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded hover:bg-blue-200 transition-colors"
                  >
                    Usar
                  </button>
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">{t('budgets.email.subject')}</label>
              <input
                type="text"
                placeholder={`${t('budgets.email.placeholders.subject')} #${numero}`}
                value={emailData.subject}
                onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">{t('budgets.email.message')}</label>
              <textarea
                placeholder={t('budgets.email.placeholders.message')}
                value={emailData.message}
                onChange={(e) => setEmailData({ ...emailData, message: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                rows="4"
              />
            </div>

            {/* Botones */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={onClose}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                {t('system.cancel')}
              </button>
              <button
                onClick={onSend}
                disabled={enviandoEmail || !emailData.to}
                className={`flex-1 px-4 py-2 rounded-lg ${
                  enviandoEmail || !emailData.to
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                } text-white`}
              >
                {enviandoEmail ? `📤 ${t('budgets.email.sending')}` : `📧 ${t('budgets.email.send')}`}
              </button>
            </div>
          </div>

          {/* Mini preview del PDF */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span>👁️</span>
              {t('budgets.email.preview')}
            </h4>
            
            <div className="bg-white rounded-lg shadow-sm border max-h-96 overflow-y-auto">
              <div className="p-4 scale-75 transform-origin-top-left">
                <PresupuestoPreview 
                  titulo={titulo}
                  numero={numero}
                  fecha={fecha}
                  logo={logo}
                  empresa={empresa}
                  cliente={cliente}
                  trabajos={trabajos}
                  iva={iva}
                  subtotal={subtotal}
                  ivaAmount={ivaAmount}
                  total={total}
                  isCompact={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}