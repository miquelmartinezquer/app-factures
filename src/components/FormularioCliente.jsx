import { useState, useEffect } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";

export default function FormularioCliente({ 
  cliente = null, 
  onGuardar, 
  onCancelar,
  modo = "crear" // "crear" o "editar"
}) {
  const { t } = useTranslation();
  
  const [datosCliente, setDatosCliente] = useState({
    nombre: "",
    nif: "",
    direccion: "",
    telefono: "",
    email: "",
    ciudad: "",
    codigoPostal: "",
    pais: "España",
    notas: ""
  });

  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  // Cargar datos del cliente si estamos en modo edición
  useEffect(() => {
    if (cliente && modo === "editar") {
      setDatosCliente(cliente);
    } else {
      // Limpiar formulario para nuevo cliente
      setDatosCliente({
        nombre: "",
        nif: "",
        direccion: "",
        telefono: "",
        email: "",
        ciudad: "",
        codigoPostal: "",
        pais: "España",
        notas: ""
      });
    }
    setErrores({});
  }, [cliente, modo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatosCliente(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!datosCliente.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    }

    if (!datosCliente.nif.trim()) {
      nuevosErrores.nif = "El NIF/CIF es obligatorio";
    }

    if (datosCliente.email && !/\S+@\S+\.\S+/.test(datosCliente.email)) {
      nuevosErrores.email = "El email no tiene un formato válido";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    setGuardando(true);
    
    try {
      await onGuardar(datosCliente);
      
      // Limpiar formulario solo si es modo crear
      if (modo === "crear") {
        setDatosCliente({
          nombre: "",
          nif: "",
          direccion: "",
          telefono: "",
          email: "",
          ciudad: "",
          codigoPostal: "",
          pais: "España",
          notas: ""
        });
      }
    } catch (error) {
      console.error('Error al guardar cliente:', error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {modo === "crear" ? "➕ Nuevo Cliente" : "✏️ Editar Cliente"}
        </h2>
        <button
          onClick={onCancelar}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información básica */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre *
            </label>
            <input
              type="text"
              name="nombre"
              value={datosCliente.nombre}
              onChange={handleChange}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
                errores.nombre 
                  ? 'border-red-500 focus:ring-red-200' 
                  : 'border-gray-300 focus:ring-blue-200'
              }`}
              placeholder="Nombre completo o razón social"
            />
            {errores.nombre && (
              <p className="text-red-500 text-xs mt-1">{errores.nombre}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NIF/CIF *
            </label>
            <input
              type="text"
              name="nif"
              value={datosCliente.nif}
              onChange={handleChange}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
                errores.nif 
                  ? 'border-red-500 focus:ring-red-200' 
                  : 'border-gray-300 focus:ring-blue-200'
              }`}
              placeholder="12345678A o A12345678"
            />
            {errores.nif && (
              <p className="text-red-500 text-xs mt-1">{errores.nif}</p>
            )}
          </div>
        </div>

        {/* Contacto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              name="telefono"
              value={datosCliente.telefono}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="+34 600 000 000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={datosCliente.email}
              onChange={handleChange}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
                errores.email 
                  ? 'border-red-500 focus:ring-red-200' 
                  : 'border-gray-300 focus:ring-blue-200'
              }`}
              placeholder="cliente@email.com"
            />
            {errores.email && (
              <p className="text-red-500 text-xs mt-1">{errores.email}</p>
            )}
          </div>
        </div>

        {/* Dirección */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dirección
          </label>
          <textarea
            name="direccion"
            value={datosCliente.direccion}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Calle, número, piso..."
            rows="2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ciudad
            </label>
            <input
              type="text"
              name="ciudad"
              value={datosCliente.ciudad}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Madrid"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Código Postal
            </label>
            <input
              type="text"
              name="codigoPostal"
              value={datosCliente.codigoPostal}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="28001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              País
            </label>
            <select
              name="pais"
              value={datosCliente.pais}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="España">España</option>
              <option value="Francia">Francia</option>
              <option value="Portugal">Portugal</option>
              <option value="Italia">Italia</option>
              <option value="Alemania">Alemania</option>
              <option value="Reino Unido">Reino Unido</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
        </div>

        {/* Notas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notas adicionales
          </label>
          <textarea
            name="notas"
            value={datosCliente.notas}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Información adicional sobre el cliente..."
            rows="3"
          />
        </div>

        {/* Botones */}
        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onCancelar}
            className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={guardando}
            className={`flex-1 px-6 py-3 rounded-lg transition-colors ${
              guardando
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            } text-white`}
          >
            {guardando 
              ? '⏳ Guardando...' 
              : modo === "crear" 
                ? '💾 Crear Cliente' 
                : '✅ Actualizar Cliente'
            }
          </button>
        </div>
      </form>
    </div>
  );
}