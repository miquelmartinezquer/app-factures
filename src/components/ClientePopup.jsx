import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";

export default function ClientePopup({ cliente, onSave, onClose }) {
  const { t } = useTranslation();
  const [clienteTemporal, setClienteTemporal] = useState(cliente);

  const guardarCliente = () => {
    onSave(clienteTemporal);
    onClose();
  };

  const cerrarPopup = () => {
    setClienteTemporal({ nombre: "", nif: "", direccion: "", telefono: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-xl font-bold mb-4 text-gray-800">{t('budgets.client.title')}</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.client.name')}</label>
            <input
              type="text"
              value={clienteTemporal.nombre}
              onChange={(e) => setClienteTemporal({...clienteTemporal, nombre: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              placeholder={t('budgets.client.placeholders.name')}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.client.nif')}</label>
            <input
              type="text"
              value={clienteTemporal.nif}
              onChange={(e) => setClienteTemporal({...clienteTemporal, nif: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              placeholder={t('budgets.client.placeholders.nif')}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.client.address')}</label>
            <textarea
              value={clienteTemporal.direccion}
              onChange={(e) => setClienteTemporal({...clienteTemporal, direccion: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              placeholder={t('budgets.client.placeholders.address')}
              rows="2"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.client.phone')}</label>
            <input
              type="text"
              value={clienteTemporal.telefono}
              onChange={(e) => setClienteTemporal({...clienteTemporal, telefono: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              placeholder={t('budgets.client.placeholders.phone')}
            />
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <button
            onClick={cerrarPopup}
            className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
          >
            {t('system.cancel')}
          </button>
          <button
            onClick={guardarCliente}
            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            {t('system.save')}
          </button>
        </div>
      </div>
    </div>
  );
}