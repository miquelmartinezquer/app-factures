import { useTranslation } from "../i18n/useTranslation.jsx";
import { usePresupuestosHistorial } from "../hooks/usePresupuestosHistorial.js";

export default function HistorialPresupuestosModal({ cliente, isOpen, onClose }) {
  const { t } = useTranslation();
  const { obtenerPresupuestosCliente, obtenerEstadisticasCliente, eliminarPresupuesto } = usePresupuestosHistorial();

  if (!isOpen || !cliente) return null;

  const clienteId = `${cliente.nombre}_${cliente.nif || 'sin_nif'}`.toLowerCase().replace(/\s+/g, '_');
  const presupuestos = obtenerPresupuestosCliente(clienteId);
  const estadisticas = obtenerEstadisticasCliente(clienteId);

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleEliminarPresupuesto = (presupuestoId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este presupuesto del historial?')) {
      eliminarPresupuesto(clienteId, presupuestoId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                📄 Historial de Presupuestos
              </h2>
              <p className="text-blue-100">
                <strong>{cliente.nombre}</strong> {cliente.nif && `• ${cliente.nif}`}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl font-bold"
            >
              ×
            </button>
          </div>
          
          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <div className="text-2xl font-bold">{estadisticas.total}</div>
              <div className="text-sm">Presupuestos totales</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <div className="text-2xl font-bold">€{estadisticas.totalFacturado.toFixed(0)}</div>
              <div className="text-sm">Total facturado</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <div className="text-2xl font-bold">€{estadisticas.promedioPresupuesto.toFixed(0)}</div>
              <div className="text-sm">Promedio por presupuesto</div>
            </div>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-6 overflow-y-auto max-h-96">
          {presupuestos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Sin presupuestos
              </h3>
              <p className="text-gray-500">
                Este cliente aún no tiene presupuestos generados.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {presupuestos.map((presupuesto) => (
                <div 
                  key={presupuesto.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {presupuesto.titulo} #{presupuesto.numero}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {formatearFecha(presupuesto.fecha)} • {presupuesto.accion}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-green-600">
                        €{presupuesto.total.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">
                        IVA {presupuesto.iva}%
                      </div>
                    </div>
                  </div>

                  {/* Detalles de trabajos */}
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <h5 className="font-medium text-gray-700 mb-2">Trabajos realizados:</h5>
                    <div className="space-y-1">
                      {presupuesto.trabajos.map((trabajo, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{trabajo.concepto}</span>
                          <span>
                            {trabajo.cantidad} × €{trabajo.precioUnitario} = €{(trabajo.cantidad * trabajo.precioUnitario).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal:</span>
                        <span>€{presupuesto.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>IVA ({presupuesto.iva}%):</span>
                        <span>€{presupuesto.ivaAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-semibold">
                        <span>Total:</span>
                        <span>€{presupuesto.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEliminarPresupuesto(presupuesto.id)}
                      className="text-red-600 hover:text-red-800 text-sm px-3 py-1 rounded border border-red-200 hover:bg-red-50 transition-colors"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}