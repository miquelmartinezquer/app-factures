import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";
import { useClientes } from "../hooks/useClientes.js";
import { usePresupuestoContext } from "../context/PresupuestoContext.jsx";

export default function SelectorClientes({ onCerrar, modoDirecto = false }) {
  const { t } = useTranslation();
  const { clientes } = useClientes();
  const { cliente, cargarClienteDesdeDB, limpiarCliente } = usePresupuestoContext();
  const [busqueda, setBusqueda] = useState("");
  const [mostrarTodos, setMostrarTodos] = useState(false);

  // Filtrar clientes según la búsqueda
  const clientesFiltrados = clientes.filter(cliente => {
    if (!busqueda) return true;
    const terminoBusqueda = busqueda.toLowerCase();
    return (
      cliente.nombre.toLowerCase().includes(terminoBusqueda) ||
      cliente.nif.toLowerCase().includes(terminoBusqueda) ||
      cliente.poblacion.toLowerCase().includes(terminoBusqueda)
    );
  });

  const clientesAMostrar = mostrarTodos ? clientesFiltrados : clientesFiltrados.slice(0, 5);

  const handleSeleccionarCliente = (clienteData) => {
    cargarClienteDesdeDB(clienteData);
    onCerrar();
  };

  const handleLimpiarCliente = () => {
    limpiarCliente();
    onCerrar();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] mx-4 flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg flex justify-between items-center">
          <h2 className="text-xl font-bold">👥 Seleccionar Cliente</h2>
          <button
            onClick={onCerrar}
            className="text-white hover:text-gray-200 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Búsqueda */}
        <div className="p-4 border-b">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Buscar por nombre, NIF o población..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              onClick={handleLimpiarCliente}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 flex items-center gap-2"
            >
              <span>🗑️</span>
              Limpiar
            </button>
          </div>
        </div>

        {/* Cliente actual */}
        {cliente && cliente.nombre && (
          <div className="p-4 bg-yellow-50 border-b border-yellow-200">
            <h3 className="font-semibold text-yellow-800 mb-2">🏷️ Cliente Actual:</h3>
            <div className="bg-white p-3 rounded border">
              <div className="font-semibold">{cliente.nombre}</div>
              <div className="text-sm text-gray-600">{cliente.nif}</div>
              <div className="text-sm text-gray-600">{cliente.direccion}</div>
            </div>
          </div>
        )}

        {/* Lista de clientes */}
        <div className="flex-1 overflow-y-auto p-4">
          {clientes.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📭</div>
              <div>No hay clientes registrados</div>
              <div className="text-sm mt-2">Usa el panel de desarrollo para cargar clientes de ejemplo</div>
            </div>
          ) : clientesFiltrados.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">🔍</div>
              <div>No se encontraron clientes</div>
              <div className="text-sm mt-2">Prueba con otros términos de búsqueda</div>
            </div>
          ) : (
            <>
              <div className="grid gap-3">
                {clientesAMostrar.map((cliente) => (
                  <div
                    key={cliente.id}
                    onClick={() => handleSeleccionarCliente(cliente)}
                    className="bg-white border rounded-lg p-4 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{cliente.nombre}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          <span className="font-medium">NIF:</span> {cliente.nif}
                        </div>
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Dirección:</span> {cliente.direccion}, {cliente.poblacion} {cliente.codigoPostal}
                        </div>
                        {cliente.telefono && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Teléfono:</span> {cliente.telefono}
                          </div>
                        )}
                        {cliente.email && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Email:</span> {cliente.email}
                          </div>
                        )}
                        {cliente.contacto && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Contacto:</span> {cliente.contacto}
                          </div>
                        )}
                      </div>
                      <div className="text-blue-600 font-bold">→</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mostrar más */}
              {!mostrarTodos && clientesFiltrados.length > 5 && (
                <div className="text-center mt-4">
                  <button
                    onClick={() => setMostrarTodos(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    Ver todos ({clientesFiltrados.length} clientes)
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer con estadísticas */}
        <div className="bg-gray-50 px-6 py-3 rounded-b-lg border-t">
          <div className="text-sm text-gray-600 text-center">
            📊 Total: {clientes.length} clientes | 
            🔍 Mostrados: {clientesAMostrar.length} clientes
            {busqueda && ` | Búsqueda: "${busqueda}"`}
          </div>
        </div>
      </div>
    </div>
  );
}