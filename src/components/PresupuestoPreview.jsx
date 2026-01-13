import { useTranslation } from "../i18n/useTranslation.jsx";

export default function PresupuestoPreview({ 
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
  total,
  isCompact = false
}) {
  const { t } = useTranslation();

  const containerClass = isCompact 
    ? "text-xs" 
    : "";

  const titleClass = isCompact 
    ? "text-lg font-bold text-indigo-900" 
    : "text-2xl font-bold text-indigo-900";

  const logoHeight = isCompact ? 30 : 60;
  const cardPadding = isCompact ? "p-2" : "p-3";
  const tableTextSize = isCompact ? "text-xs" : "text-xs";
  const totalsWidth = isCompact ? "w-32" : "w-48";

  return (
    <div className={containerClass}>
      <h2 className={`${isCompact ? 'text-lg' : 'text-2xl'} font-bold text-gray-800 mb-6 text-center`}>
        📋 {t('budgets.preview')}
      </h2>
      
      {/* Logo y título centrados */}
      <div className="flex flex-col items-center mb-4">
        {logo && (
          <img
            src={logo}
            alt="Logo preview"
            style={{ height: logoHeight, width: "auto", marginBottom: 8 }}
          />
        )}
        <h1 className={titleClass}>{titulo}</h1>
        <div className={`flex w-full justify-between mt-1 text-gray-600 ${isCompact ? 'text-xs' : 'text-sm'}`}>
          <span>ID: {numero}</span>
          <span>{fecha}</span>
        </div>
      </div>

      {/* Empresa y Cliente en tarjetas */}
      {(empresa.nombre || (cliente && cliente.nombre)) && (
        <div className={`flex gap-3 mb-${isCompact ? '4' : '6'}`}>
          {empresa.nombre && (
            <div className={`bg-indigo-50 rounded-lg ${cardPadding} shadow-sm flex-1`}>
              <h3 className={`font-semibold text-indigo-700 mb-2 ${isCompact ? 'text-xs' : 'text-sm'}`}>
                {t('budgets.company.previewTitle')}
              </h3>
              <p className="text-xs"><strong>{t('budgets.company.name')}:</strong> {empresa.nombre || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.company.nif')}:</strong> {empresa.nif || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.company.address')}:</strong> {empresa.direccion || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.company.phone')}:</strong> {empresa.telefono || '-'}</p>
            </div>
          )}
          {cliente && cliente.nombre && (
            <div className={`bg-indigo-50 rounded-lg ${cardPadding} shadow-sm flex-1`}>
              <h3 className={`font-semibold text-indigo-700 mb-2 ${isCompact ? 'text-xs' : 'text-sm'}`}>
                {t('budgets.client.previewTitle')}
              </h3>
              <p className="text-xs"><strong>{t('budgets.client.name')}:</strong> {cliente.nombre || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.client.nif')}:</strong> {cliente.nif || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.client.address')}:</strong> {cliente.direccion || '-'}</p>
              <p className="text-xs"><strong>{t('budgets.client.phone')}:</strong> {cliente.telefono || '-'}</p>
            </div>
          )}
        </div>
      )}

      {/* Tabla de trabajos */}
      <div className="mb-4">
        <table className={`w-full border-collapse border border-gray-300 ${tableTextSize}`}>
          <thead>
            <tr className="bg-indigo-100">
              <th className="border border-gray-300 px-2 py-1 text-left font-semibold">
                {t('budgets.table.concept')}
              </th>
              <th className="border border-gray-300 px-2 py-1 text-center font-semibold">
                {t('budgets.table.quantityShort')}
              </th>
              <th className="border border-gray-300 px-2 py-1 text-right font-semibold">
                {t('budgets.table.price')}
              </th>
              <th className="border border-gray-300 px-2 py-1 text-right font-semibold">
                {t('budgets.table.total')}
              </th>
            </tr>
          </thead>
          <tbody>
            {trabajos.map((trabajo, index) => (
              <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                <td className="border border-gray-300 px-2 py-1">{trabajo.concepto || '-'}</td>
                <td className="border border-gray-300 px-2 py-1 text-center">{trabajo.cantidad}</td>
                <td className="border border-gray-300 px-2 py-1 text-right">{trabajo.precioUnitario.toFixed(2)}€</td>
                <td className="border border-gray-300 px-2 py-1 text-right">
                  {(trabajo.cantidad * trabajo.precioUnitario).toFixed(2)}€
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totales en caja */}
      <div className="flex justify-end">
        <div className={`bg-green-50 rounded-lg ${cardPadding} ${totalsWidth} shadow text-right border`}>
          <p className={`text-green-700 font-semibold ${isCompact ? 'text-xs' : 'text-sm'}`}>
            {t('budgets.table.subtotal')}: {subtotal.toFixed(2)} €
          </p>
          <p className={`text-green-700 font-semibold ${isCompact ? 'text-xs' : 'text-sm'}`}>
            {t('budgets.fields.iva')} ({iva}%): {ivaAmount.toFixed(2)} €
          </p>
          <h3 className={`${isCompact ? 'text-sm' : 'text-lg'} font-bold text-green-900 mt-1`}>
            {t('budgets.table.totalAmount')}: {total.toFixed(2)} €
          </h3>
        </div>
      </div>
    </div>
  );
}