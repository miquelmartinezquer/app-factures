import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";

export default function EmpresaPopup({ empresa, onSave, onClose }) {
  const { t } = useTranslation();
  const [empresaTemporal, setEmpresaTemporal] = useState(empresa);

  const guardarEmpresa = () => {
    onSave(empresaTemporal);
    onClose();
  };

  const cerrarPopup = () => {
    setEmpresaTemporal({ nombre: "", nif: "", direccion: "", telefono: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-xl font-bold mb-4 text-gray-800">{t('budgets.company.title')}</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.company.name')}</label>
            <input
              type="text"
              value={empresaTemporal.nombre}
              onChange={(e) => setEmpresaTemporal({...empresaTemporal, nombre: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
              placeholder={t('budgets.company.placeholders.name')}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.company.nif')}</label>
            <input
              type="text"
              value={empresaTemporal.nif}
              onChange={(e) => setEmpresaTemporal({...empresaTemporal, nif: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
              placeholder={t('budgets.company.placeholders.nif')}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.company.address')}</label>
            <textarea
              value={empresaTemporal.direccion}
              onChange={(e) => setEmpresaTemporal({...empresaTemporal, direccion: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
              placeholder={t('budgets.company.placeholders.address')}
              rows="2"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">{t('budgets.company.phone')}</label>
            <input
              type="text"
              value={empresaTemporal.telefono}
              onChange={(e) => setEmpresaTemporal({...empresaTemporal, telefono: e.target.value})}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
              placeholder={t('budgets.company.placeholders.phone')}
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
            onClick={guardarEmpresa}
            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            {t('system.save')}
          </button>
        </div>
      </div>
    </div>
  );
}