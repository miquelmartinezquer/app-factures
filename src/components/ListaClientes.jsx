import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";
import { usePresupuestosHistorial } from "../hooks/usePresupuestosHistorial.js";
import HistorialPresupuestosModal from "./HistorialPresupuestosModal.jsx";

export default function ListaClientes({ 
  clientes, 
  onEditarCliente, 
  onEliminarCliente, 
  onSeleccionarCliente 
}) {
  const { t } = useTranslation();
  const { obtenerEstadisticasCliente } = usePresupuestosHistorial();
  const [busqueda, setBusqueda] = useState("");
  const [ordenarPor, setOrdenarPor] = useState("nombre");
  const [ordenAscendente, setOrdenAscendente] = useState(true);
  const [clienteAEliminar, setClienteAEliminar] = useState(null);
  const [clienteHistorial, setClienteHistorial] = useState(null);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);

  const handleVerHistorial = (cliente) => {
    setClienteHistorial(cliente);
    setMostrarHistorial(true);
  };

  const handleCerrarHistorial = () => {
    setMostrarHistorial(false);
    setClienteHistorial(null);
  };

  // Filtrar clientes por búsqueda
  const clientesFiltrados = clientes.filter(cliente => {
    const termino = busqueda.toLowerCase();
    return (
      cliente.nombre.toLowerCase().includes(termino) ||
      cliente.nif.toLowerCase().includes(termino) ||
      cliente.email?.toLowerCase().includes(termino) ||
      cliente.telefono?.includes(termino) ||
      cliente.ciudad?.toLowerCase().includes(termino)
    );
  });

  // Ordenar clientes
  const clientesOrdenados = [...clientesFiltrados].sort((a, b) => {
    let valorA = a[ordenarPor] || "";
    let valorB = b[ordenarPor] || "";
    
    if (typeof valorA === 'string') {
      valorA = valorA.toLowerCase();
      valorB = valorB.toLowerCase();
    }
    
    if (ordenAscendente) {
      return valorA > valorB ? 1 : -1;
    } else {
      return valorA < valorB ? 1 : -1;
    }
  });

  const handleOrdenar = (campo) => {
    if (ordenarPor === campo) {
      setOrdenAscendente(!ordenAscendente);
    } else {
      setOrdenarPor(campo);
      setOrdenAscendente(true);
    }
  };

  const confirmarEliminacion = (cliente) => {
    setClienteAEliminar(cliente);
  };

  const ejecutarEliminacion = () => {
    if (clienteAEliminar) {
      onEliminarCliente(clienteAEliminar.id);
      setClienteAEliminar(null);
    }
  };

  const formatearFecha = (fechaISO) => {
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          👥 Lista de Clientes ({clientes.length})
        </h2>

        {/* Barra de búsqueda y filtros */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 Buscar por nombre, NIF, email, teléfono o ciudad..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={ordenarPor}
              onChange={(e) => setOrdenarPor(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="nombre">Ordenar por Nombre</option>
              <option value="nif">Ordenar por NIF</option>
              <option value="ciudad">Ordenar por Ciudad</option>
              <option value="fechaCreacion">Ordenar por Fecha</option>
            </select>
            
            <button
              onClick={() => setOrdenAscendente(!ordenAscendente)}
              className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors"
              title={ordenAscendente ? "Cambiar a descendente" : "Cambiar a ascendente"}
            >
              {ordenAscendente ? "↑" : "↓"}
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de clientes */}
      {clientesOrdenados.length === 0 ? (
        <div className="text-center py-12">
          {clientes.length === 0 ? (
            <div>
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No hay clientes registrados
              </h3>
              <p className="text-gray-500">
                Crea tu primer cliente para empezar a gestionar tu cartera
              </p>
            </div>
          ) : (
            <div>
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No se encontraron clientes
              </h3>
              <p className="text-gray-500">
                Intenta con otros términos de búsqueda
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th 
                  className="text-left p-4 font-semibold cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleOrdenar('nombre')}
                >
                  Nombre {ordenarPor === 'nombre' && (ordenAscendente ? '↑' : '↓')}
                </th>
                <th 
                  className="text-left p-4 font-semibold cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleOrdenar('nif')}
                >
                  NIF/CIF {ordenarPor === 'nif' && (ordenAscendente ? '↑' : '↓')}
                </th>
                <th className="text-left p-4 font-semibold">Contacto</th>
                <th 
                  className="text-left p-4 font-semibold cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleOrdenar('ciudad')}
                >
                  Ubicación {ordenarPor === 'ciudad' && (ordenAscendente ? '↑' : '↓')}
                </th>
                <th className="text-center p-4 font-semibold">
                  Presupuestos
                </th>
                <th 
                  className="text-left p-4 font-semibold cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleOrdenar('fechaCreacion')}
                >
                  Creado {ordenarPor === 'fechaCreacion' && (ordenAscendente ? '↑' : '↓')}
                </th>
                <th className="text-center p-4 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientesOrdenados.map((cliente, index) => (
                <tr 
                  key={cliente.id}
                  className={`border-t ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                >
                  <td className="p-4">
                    <div>
                      <div className="font-semibold text-gray-900">{cliente.nombre}</div>
                      {cliente.notas && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {cliente.notas}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                      {cliente.nif}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      {cliente.telefono && (
                        <div>📞 {cliente.telefono}</div>
                      )}
                      {cliente.email && (
                        <div>📧 {cliente.email}</div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      {cliente.ciudad && (
                        <div>🏙️ {cliente.ciudad}</div>
                      )}
                      {cliente.codigoPostal && (
                        <div>📮 {cliente.codigoPostal}</div>
                      )}
                      {cliente.pais && cliente.pais !== 'España' && (
                        <div>🌍 {cliente.pais}</div>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    {(() => {
                      const clienteId = `${cliente.nombre}_${cliente.nif || 'sin_nif'}`.toLowerCase().replace(/\s+/g, '_');
                      console.log('🔍 ListaClientes - Buscando estadísticas para cliente ID:', clienteId);
                      const estadisticas = obtenerEstadisticasCliente(clienteId);
                      console.log('📊 Estadísticas obtenidas:', estadisticas);
                      
                      return (
                        <div className="text-sm">
                          <div className="font-semibold text-blue-600">
                            {estadisticas.total} 📄
                          </div>
                          {estadisticas.total > 0 && (
                            <div className="text-xs text-gray-500">
                              €{estadisticas.totalFacturado.toFixed(0)}
                            </div>
                          )}
                          {estadisticas.total > 0 && (
                            <button
                              onClick={() => handleVerHistorial(cliente)}
                              className="text-xs text-blue-500 hover:text-blue-700 mt-1"
                              title="Ver historial de presupuestos"
                            >
                              Ver historial
                            </button>
                          )}
                        </div>
                      );
                    })()}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {formatearFecha(cliente.fechaCreacion)}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onSeleccionarCliente && onSeleccionarCliente(cliente)}
                        className="bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-lg text-sm transition-colors"
                        title="Seleccionar cliente"
                      >
                        ✓
                      </button>
                      <button
                        onClick={() => onEditarCliente(cliente)}
                        className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-lg text-sm transition-colors"
                        title="Editar cliente"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => confirmarEliminacion(cliente)}
                        className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-lg text-sm transition-colors"
                        title="Eliminar cliente"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal de confirmación para eliminar */}
      {clienteAEliminar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              🗑️ Confirmar Eliminación
            </h3>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres eliminar el cliente{" "}
              <strong>{clienteAEliminar.nombre}</strong>?
              <br />
              <span className="text-sm text-red-600">Esta acción no se puede deshacer.</span>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setClienteAEliminar(null)}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={ejecutarEliminacion}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Historial de Presupuestos */}
      <HistorialPresupuestosModal
        cliente={clienteHistorial}
        isOpen={mostrarHistorial}
        onClose={handleCerrarHistorial}
      />
    </div>
  );
}