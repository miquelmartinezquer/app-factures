import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";
import { useClientes } from "../hooks/useClientes.js";
import { usePresupuestoContext } from "../context/PresupuestoContext.jsx";
import FormularioCliente from "../components/FormularioCliente.jsx";
import ListaClientes from "../components/ListaClientes.jsx";

export default function ClientesView({ currentUser, onBackToMenu, onLogout }) {
  const { t } = useTranslation();
  const [vistaActual, setVistaActual] = useState('lista'); // 'lista' | 'formulario'
  const { cargarClienteDesdeDB } = usePresupuestoContext();
  
  const {
    clientes,
    clienteSeleccionado,
    modoEdicion,
    crearCliente,
    actualizarCliente,
    eliminarCliente,
    seleccionarCliente,
    limpiarSeleccion,
    iniciarCreacion,
    setModoEdicion,
    resetearBaseDatos,
    limpiarBaseDatos
  } = useClientes();

  // Manejar creación de nuevo cliente
  const handleNuevoCliente = () => {
    iniciarCreacion();
    setVistaActual('formulario');
  };

  // Manejar edición de cliente existente
  const handleEditarCliente = (cliente) => {
    seleccionarCliente(cliente);
    setVistaActual('formulario');
  };

  // Manejar guardar cliente (crear o actualizar)
  const handleGuardarCliente = async (datosCliente) => {
    try {
      if (clienteSeleccionado) {
        // Actualizar cliente existente
        await actualizarCliente(clienteSeleccionado.id, datosCliente);
      } else {
        // Crear nuevo cliente
        await crearCliente(datosCliente);
      }
      
      // Volver a la lista
      limpiarSeleccion();
      setVistaActual('lista');
    } catch (error) {
      console.error('Error al guardar cliente:', error);
      throw error;
    }
  };

  // Manejar cancelar formulario
  const handleCancelarFormulario = () => {
    limpiarSeleccion();
    setVistaActual('lista');
  };

  // Manejar selección de cliente para presupuestos
  const handleSeleccionarClienteParaPresupuesto = (cliente) => {
    // Cargar el cliente en el contexto global
    cargarClienteDesdeDB(cliente);
    // Mostrar confirmación y redirigir a presupuestos
    alert(`Cliente ${cliente.nombre} cargado en presupuesto. Redirigiendo...`);
    // Aquí podrías llamar a una función para navegar a presupuestos
    // onNavigateToPresupuestos(); 
  };

  const menuOptions = [
    {
      id: 'nuevo',
      icon: '➕',
      title: 'Nuevo Cliente',
      description: 'Crear un cliente nuevo',
      color: 'bg-green-600 hover:bg-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      {/* Header con navegación */}
      <div className="max-w-7xl mx-auto mb-6 bg-white shadow-sm rounded-xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToMenu}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 text-sm flex items-center gap-2"
          >
            <span>←</span>
            Menú Principal
          </button>
          <h1 className="text-xl font-bold text-gray-800">👥 Gestión de Clientes</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">
            {currentUser?.username} ({currentUser?.role})
          </span>
          <button
            onClick={onLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm flex items-center gap-2"
          >
            <span>🚪</span>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {vistaActual === 'lista' ? (
          <>
            {/* Menú de opciones */}
            <div className="flex justify-center mb-8">
              {menuOptions.map((option) => (
                <div
                  key={option.id}
                  onClick={handleNuevoCliente}
                  className={`${option.color} text-white px-8 py-3 rounded-xl shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 w-80`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-3">{option.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{option.title}</h3>
                    <p className="text-blue-100">
                      {option.description}
                    </p>
                  </div>
                  <div className="mt-4 text-center">
                    <span className="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
                      Hacer clic para acceder →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Estadísticas rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-blue-600">{clientes.length}</div>
                <div className="text-sm text-gray-600">Total Clientes</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-green-600">
                  {clientes.filter(c => c.email).length}
                </div>
                <div className="text-sm text-gray-600">Con Email</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {clientes.filter(c => c.telefono).length}
                </div>
                <div className="text-sm text-gray-600">Con Teléfono</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {new Set(clientes.map(c => c.ciudad).filter(Boolean)).size}
                </div>
                <div className="text-sm text-gray-600">Ciudades</div>
              </div>
            </div>

            {/* Lista de clientes */}
            <ListaClientes
              clientes={clientes}
              onEditarCliente={handleEditarCliente}
              onEliminarCliente={eliminarCliente}
              onSeleccionarCliente={handleSeleccionarClienteParaPresupuesto}
            />

            {/* Panel de desarrollo */}
            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">🛠️ Herramientas de Desarrollo</h3>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={resetearBaseDatos}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm flex items-center gap-2"
                  title="Cargar 5 clientes de ejemplo"
                >
                  <span>🔄</span>
                  Resetear BD (5 clientes)
                </button>
                <button
                  onClick={limpiarBaseDatos}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm flex items-center gap-2"
                  title="Eliminar todos los clientes"
                >
                  <span>🗑️</span>
                  Limpiar BD
                </button>
                <button
                  onClick={() => {
                    const stored = localStorage.getItem('clientes');
                    const count = stored ? JSON.parse(stored).length : 0;
                    alert(`localStorage tiene ${count} clientes guardados`);
                  }}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 text-sm flex items-center gap-2"
                  title="Verificar localStorage"
                >
                  <span>🔍</span>
                  Verificar Storage
                </button>
                <div className="bg-white px-3 py-2 rounded border text-sm text-gray-600">
                  <strong>Info:</strong> {clientes.length} clientes en memoria
                </div>
                <div className="bg-white px-3 py-2 rounded border text-sm text-gray-600">
                  <strong>Storage:</strong> Los datos se guardan en localStorage
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Formulario de cliente */
          <FormularioCliente
            cliente={clienteSeleccionado}
            onGuardar={handleGuardarCliente}
            onCancelar={handleCancelarFormulario}
            modo={clienteSeleccionado ? "editar" : "crear"}
          />
        )}
      </div>
    </div>
  );
}