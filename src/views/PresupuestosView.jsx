import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";
import PresupuestoPreview from "../components/PresupuestoPreview.jsx";
import SelectorClientes from "../components/SelectorClientes.jsx";
import EmailPopup from "../components/EmailPopup.jsx";
import { usePresupuestoContext } from "../context/PresupuestoContext.jsx";
import { useEmpresaConfig } from "../context/EmpresaConfigContext.jsx";
import { usePDF } from "../hooks/usePDF.js";
import { useEmail } from "../hooks/useEmail.js";

export default function PresupuestosView({ currentUser, onBackToMenu, onLogout }) {
  const { t } = useTranslation();
  
  // Estados de popups
  const [mostrarPopupEmail, setMostrarPopupEmail] = useState(false);
  const [mostrarSelectorClientes, setMostrarSelectorClientes] = useState(false);

  // Hook personalizado para manejar presupuestos desde el contexto
  const {
    titulo, setTitulo,
    numero, setNumero,
    empresa, setEmpresa,
    cliente, setCliente,
    trabajos, setTrabajos,
    iva, setIva,
    mostrarCliente, setMostrarCliente,
    subtotal,
    ivaAmount,
    total,
    fecha,
    handleTrabajoChange,
    addTrabajo,
    removeTrabajo,
    cargarClienteDesdeDB,
    limpiarCliente,
    guardarEnHistorial
  } = usePresupuestoContext();

  // Hook para configuración de empresa
  const {
    getEmpresaParaPresupuesto,
    mostrarEnPresupuestos,
    setMostrarEmpresa,
    logo: logoEmpresa
  } = useEmpresaConfig();

  // Obtener datos de empresa de la configuración
  const empresaConfig = getEmpresaParaPresupuesto();

  // Hook personalizado para PDF
  const { generarPDF } = usePDF({
    titulo, numero, 
    empresa: mostrarEnPresupuestos ? empresaConfig : empresa, 
    cliente: mostrarCliente ? cliente : null, trabajos, iva, 
    logo: mostrarEnPresupuestos ? logoEmpresa : null,
    subtotal, ivaAmount, total, fecha, setNumero, guardarEnHistorial
  });

  // Hook personalizado para email
  const {
    emailData, setEmailData,
    enviandoEmail,
    mensajeEstado,
    enviarEmail
  } = useEmail({ 
    titulo, numero, 
    empresa: mostrarEnPresupuestos ? empresaConfig : empresa, 
    cliente: mostrarCliente ? cliente : null, trabajos, iva, fecha, 
    logo: mostrarEnPresupuestos ? logoEmpresa : null, 
    setNumero, guardarEnHistorial 
  });

  // Funciones para manejar popups
  const abrirPopupEmail = () => {
    // Validar que hay cliente seleccionado
    if (!cliente || !cliente.nombre) {
      alert('❌ Has de seleccionar un cliente antes de enviar el email del presupuesto.');
      return;
    }
    
    // Auto-rellenar el email del cliente si está disponible
    if (cliente.email) {
      setEmailData(prev => ({
        ...prev,
        to: cliente.email
      }));
    }
    
    setMostrarPopupEmail(true);
  };
  
  const cerrarPopupEmail = () => setMostrarPopupEmail(false);
  
  // Funciones para el selector de clientes
  const abrirSelectorClientes = () => setMostrarSelectorClientes(true);
  const cerrarSelectorClientes = () => setMostrarSelectorClientes(false);

  const enviarEmailDesdePopup = async () => {
    // Validar cliente seleccionado
    if (!cliente || !cliente.nombre) {
      alert('❌ Has de seleccionar un cliente antes de enviar el email.');
      return;
    }
    
    // Validar email de destino
    if (!emailData.to) {
      alert('❌ Has de introducir un email de destino.');
      return;
    }
    
    setMostrarPopupEmail(false);
    await enviarEmail();
  };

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
            {t('system.mainMenu')}
          </button>
          <h1 className="text-xl font-bold text-gray-800">📋 {t('budgets.title')}</h1>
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
            {t('system.logout')}
          </button>
        </div>
      </div>

      {/* Layout principal con preview izquierda y configuración derecha */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        
        {/* COLUMNA IZQUIERDA - PREVIEW */}
        <div className="bg-white shadow-lg rounded-xl p-6 order-2 lg:order-1">
          <PresupuestoPreview 
            titulo={titulo}
            numero={numero}
            fecha={fecha}
            logo={mostrarEnPresupuestos ? logoEmpresa : null}
            empresa={mostrarEnPresupuestos ? empresaConfig : empresa}
            cliente={mostrarCliente ? cliente : null}
            trabajos={trabajos}
            iva={iva}
            subtotal={subtotal}
            ivaAmount={ivaAmount}
            total={total}
          />
        </div>

        {/* COLUMNA DERECHA - CONFIGURACIÓN */}
        <div className="bg-white shadow-md rounded-xl p-6 space-y-6 order-1 lg:order-2">
          <h2 className="text-2xl font-bold text-gray-800">⚙️ {t('budgets.configuration')}</h2>

          {/* Configuración de empresa y cliente */}
          <div className="flex flex-col gap-3 mb-6">
            {/* Estado de la empresa */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-purple-800">🏢 Datos de Empresa</h3>
                  {mostrarEnPresupuestos && empresaConfig.nombre ? (
                    <p className="text-sm text-purple-600">✅ {empresaConfig.nombre}</p>
                  ) : (
                    <p className="text-sm text-purple-600">⚠️ Configura tu empresa en Configuración</p>
                  )}
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mostrarEnPresupuestos}
                    onChange={(e) => setMostrarEmpresa(e.target.checked)}
                    className="w-4 h-4 text-purple-600"
                  />
                  <span className="text-sm text-purple-700">Mostrar</span>
                </label>
              </div>
            </div>

            {/* Selección de cliente */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="font-semibold text-blue-800">👤 Cliente</h3>
                  {cliente.nombre ? (
                    <p className="text-sm text-blue-600">✅ {cliente.nombre}</p>
                  ) : (
                    <p className="text-sm text-blue-600">⚠️ Selecciona un cliente</p>
                  )}
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mostrarCliente}
                    onChange={(e) => setMostrarCliente(e.target.checked)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-blue-700">Mostrar</span>
                </label>
              </div>
              <div className="flex justify-center">
                <button
                  onClick={abrirSelectorClientes}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors text-sm"
                >
                  <span>📋</span>
                  {cliente.nombre ? 'Cambiar Cliente' : 'Seleccionar Cliente'}
                </button>
              </div>
            </div>
          </div>

          {/* Título */}
          <div className="flex flex-col gap-2">
            <label className="block text-gray-700">{t('budgets.fields.title')}</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
            />
          </div>

          {/* IVA */}
          <div className="flex flex-col gap-2">
            <label className="block text-gray-700">{t('budgets.fields.iva')}</label>
            <input
              type="number"
              value={iva}
              onChange={(e) => setIva(Number(e.target.value))}
              className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Trabajos */}
          <div>
            <h3 className="text-xl font-semibold mb-3">{t('budgets.fields.works')}</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {trabajos.map((trabajo, index) => (
                <div key={index} className="flex gap-2 items-center p-3 bg-gray-50 rounded-lg">
                  <input
                    type="text"
                    name="concepto"
                    placeholder={t('budgets.fields.concept')}
                    value={trabajo.concepto}
                    onChange={(e) => handleTrabajoChange(index, e)}
                    className="flex-1 border rounded-lg px-2 py-1 text-sm focus:ring focus:ring-blue-200"
                  />
                  <input
                    type="number"
                    name="cantidad"
                    placeholder={t('budgets.table.quantityShort')}
                    value={trabajo.cantidad}
                    onChange={(e) => handleTrabajoChange(index, e)}
                    className="w-16 border rounded-lg px-2 py-1 text-center text-sm focus:ring focus:ring-blue-200"
                  />
                  <input
                    type="number"
                    name="precioUnitario"
                    placeholder={`${t('budgets.fields.price')} €`}
                    value={trabajo.precioUnitario}
                    onChange={(e) => handleTrabajoChange(index, e)}
                    className="w-20 border rounded-lg px-2 py-1 text-right text-sm focus:ring focus:ring-blue-200"
                  />
                  <button
                    onClick={() => removeTrabajo(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>
            
            <button
              onClick={addTrabajo}
              className="w-full mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              ➕ {t('budgets.fields.addWork')}
            </button>
          </div>

          {/* Botones de acción principales */}
          <div className="flex flex-col gap-3 mt-6">
            <button
              onClick={generarPDF}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors justify-center"
            >
              <span>💾</span>
              {t('budgets.actions.downloadPDF')}
            </button>
            
            <button
              onClick={abrirPopupEmail}
              disabled={!cliente || !cliente.nombre}
              className={`px-6 py-3 rounded-lg flex items-center gap-2 transition-colors justify-center ${
                cliente && cliente.nombre 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              title={!cliente || !cliente.nombre ? 'Selecciona un cliente para enviar email' : 'Enviar presupuesto por email'}
            >
              <span>📧</span>
              {t('budgets.actions.sendEmail')}
            </button>
          </div>

          {/* Mensaje de estado */}
          {mensajeEstado && (
            <div className={`mt-4 p-3 rounded-lg text-center text-sm ${
              mensajeEstado.includes('✅') 
                ? 'bg-green-100 text-green-800' 
                : mensajeEstado.includes('❌')
                ? 'bg-red-100 text-red-800'
                : 'bg-blue-100 text-blue-800'
            }`}>
              {mensajeEstado}
            </div>
          )}

          {/* Panel de debug */}
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">🔧 Debug Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-white p-2 rounded border">
                <strong>Cliente:</strong> {mostrarCliente ? (cliente.nombre || 'Sin cliente') : 'Oculto'}
              </div>
              <div className="bg-white p-2 rounded border">
                <strong>Empresa:</strong> {mostrarEnPresupuestos ? empresaConfig.nombre || 'No configurada' : 'Oculta'}
              </div>
              <div className="bg-white p-2 rounded border">
                <strong>Trabajos:</strong> {trabajos.length} items
              </div>
              <div className="bg-white p-2 rounded border">
                <strong>Total:</strong> €{total.toFixed(2)}
              </div>
            </div>
            <button
              onClick={() => {
                const contextData = { 
                  titulo, numero, 
                  empresa: mostrarEnPresupuestos ? empresaConfig : empresa, 
                  cliente: mostrarCliente ? cliente : null, trabajos, iva, 
                  mostrarEnPresupuestos, mostrarCliente 
                };
                console.log('Context data:', contextData);
                alert('Datos del contexto loggeados en consola');
              }}
              className="mt-2 bg-gray-500 text-white px-3 py-1 rounded text-xs hover:bg-gray-600"
            >
              📋 Log Context
            </button>
          </div>
        </div>
      </div>

      {/* Popups */}
      {mostrarPopupEmail && (
        <EmailPopup
          emailData={emailData}
          setEmailData={setEmailData}
          enviandoEmail={enviandoEmail}
          onSend={enviarEmailDesdePopup}
          onClose={cerrarPopupEmail}
          // Props para el preview
          titulo={titulo}
          numero={numero}
          fecha={fecha}
          logo={mostrarEnPresupuestos ? logoEmpresa : null}
          empresa={mostrarEnPresupuestos ? empresaConfig : empresa}
          cliente={mostrarCliente ? cliente : null}
          trabajos={trabajos}
          iva={iva}
          subtotal={subtotal}
          ivaAmount={ivaAmount}
          total={total}
        />
      )}

      {mostrarSelectorClientes && (
        <SelectorClientes
          onCerrar={cerrarSelectorClientes}
        />
      )}
    </div>
  );
}