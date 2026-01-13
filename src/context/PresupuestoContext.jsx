import { createContext, useContext, useReducer, useEffect } from "react";
import { usePresupuestosHistorial } from "../hooks/usePresupuestosHistorial.js";

// Clave para localStorage
const STORAGE_KEY = 'presupuesto_draft';

// Función para cargar estado desde localStorage
const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading presupuesto from localStorage:', error);
  }
  return null;
};

// Función para guardar estado en localStorage
const saveToStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving presupuesto to localStorage:', error);
  }
};

// Tipos de acciones para el reducer
const ACTIONS = {
  SET_TITULO: 'SET_TITULO',
  SET_NUMERO: 'SET_NUMERO',
  SET_EMPRESA: 'SET_EMPRESA',
  SET_CLIENTE: 'SET_CLIENTE',
  SET_TRABAJOS: 'SET_TRABAJOS',
  SET_IVA: 'SET_IVA',
  SET_LOGO: 'SET_LOGO',
  SET_MOSTRAR_CLIENTE: 'SET_MOSTRAR_CLIENTE',
  CARGAR_CLIENTE_BD: 'CARGAR_CLIENTE_BD',
  LIMPIAR_CLIENTE: 'LIMPIAR_CLIENTE',
  RESET_PRESUPUESTO: 'RESET_PRESUPUESTO',
  LIMPIAR_STORAGE: 'LIMPIAR_STORAGE'
};

// Estado inicial
const getInitialState = () => {
  const savedState = loadFromStorage();
  if (savedState) {
    return savedState;
  }
  
  return {
    titulo: "Presupuesto",
    numero: 1,
    empresa: {
      nombre: "",
      nif: "",
      direccion: "",
      telefono: "",
    },
    cliente: {
      nombre: "",
      nif: "",
      direccion: "",
      telefono: "",
      email: "",
      contacto: ""
    },
    trabajos: [{ concepto: "", cantidad: 1, precioUnitario: 0 }],
    iva: 21,
    logo: null,
    mostrarCliente: true
  };
};

// Reducer para manejar las acciones
function presupuestoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TITULO:
      return { ...state, titulo: action.payload };
    
    case ACTIONS.SET_NUMERO:
      return { ...state, numero: action.payload };
    
    case ACTIONS.SET_EMPRESA:
      return { ...state, empresa: { ...state.empresa, ...action.payload } };
    
    case ACTIONS.SET_CLIENTE:
      return { ...state, cliente: { ...state.cliente, ...action.payload } };
    
    case ACTIONS.SET_TRABAJOS:
      return { ...state, trabajos: action.payload };
    
    case ACTIONS.SET_IVA:
      return { ...state, iva: action.payload };
    
    case ACTIONS.SET_LOGO:
      return { ...state, logo: action.payload };
    
    case ACTIONS.SET_MOSTRAR_CLIENTE:
      return { ...state, mostrarCliente: action.payload };
    
    case ACTIONS.CARGAR_CLIENTE_BD:
      const clienteData = action.payload;
      return {
        ...state,
        cliente: {
          nombre: clienteData.nombre || "",
          nif: clienteData.nif || "",
          direccion: `${clienteData.direccion || ""}, ${clienteData.poblacion || ""} ${clienteData.codigoPostal || ""}`.trim(),
          telefono: clienteData.telefono || "",
          email: clienteData.email || "",
          contacto: clienteData.contacto || ""
        }
      };
    
    case ACTIONS.LIMPIAR_CLIENTE:
      return {
        ...state,
        cliente: {
          nombre: "",
          nif: "",
          direccion: "",
          telefono: "",
          email: "",
          contacto: ""
        }
      };
    
    case ACTIONS.RESET_PRESUPUESTO:
      const resetState = { ...getInitialState(), numero: state.numero + 1 };
      return resetState;
    
    case ACTIONS.LIMPIAR_STORAGE:
      localStorage.removeItem(STORAGE_KEY);
      return getInitialState();
    
    default:
      return state;
  }
}

// Crear el contexto
const PresupuestoContext = createContext();

// Provider del contexto
export function PresupuestoProvider({ children }) {
  const [state, dispatch] = useReducer(presupuestoReducer, getInitialState());
  const { guardarPresupuesto } = usePresupuestosHistorial();

  // Efecto para guardar en localStorage cuando cambie el estado
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // Cálculos derivados
  const subtotal = state.trabajos.reduce((acc, t) => acc + t.cantidad * t.precioUnitario, 0);
  const ivaAmount = (subtotal * state.iva) / 100;
  const total = subtotal + ivaAmount;
  const fecha = new Date().toLocaleDateString();

  // Función para guardar presupuesto en historial
  const guardarEnHistorial = (accion = 'PDF generado') => {
    console.log('🚀 guardarEnHistorial llamado con acción:', accion);
    console.log('📋 Estado del cliente:', state.cliente);
    
    if (!state.cliente || !state.cliente.nombre) {
      console.warn('No se puede guardar en historial: cliente no seleccionado');
      return null;
    }

    // Crear un ID único para el cliente basado en su información
    const clienteId = `${state.cliente.nombre}_${state.cliente.nif || 'sin_nif'}`.toLowerCase().replace(/\s+/g, '_');
    console.log('🏷️ Cliente ID generado:', clienteId);
    
    const presupuestoData = {
      numero: state.numero,
      titulo: state.titulo,
      subtotal,
      iva: state.iva,
      ivaAmount,
      total,
      trabajos: state.trabajos,
      cliente: state.cliente,
      empresa: state.empresa,
      accion
    };

    console.log('💾 Datos del presupuesto a guardar:', presupuestoData);
    const resultado = guardarPresupuesto(clienteId, presupuestoData);
    console.log('✅ Resultado del guardado:', resultado);
    return resultado;
  };

  // Acciones del contexto
  const actions = {
    setTitulo: (titulo) => dispatch({ type: ACTIONS.SET_TITULO, payload: titulo }),
    setNumero: (numero) => dispatch({ type: ACTIONS.SET_NUMERO, payload: numero }),
    setEmpresa: (empresa) => dispatch({ type: ACTIONS.SET_EMPRESA, payload: empresa }),
    setCliente: (cliente) => dispatch({ type: ACTIONS.SET_CLIENTE, payload: cliente }),
    setTrabajos: (trabajos) => dispatch({ type: ACTIONS.SET_TRABAJOS, payload: trabajos }),
    setIva: (iva) => dispatch({ type: ACTIONS.SET_IVA, payload: iva }),
    setLogo: (logo) => dispatch({ type: ACTIONS.SET_LOGO, payload: logo }),
    setMostrarCliente: (mostrar) => dispatch({ type: ACTIONS.SET_MOSTRAR_CLIENTE, payload: mostrar }),
    
    // Funciones específicas para clientes
    cargarClienteDesdeDB: (clienteData) => dispatch({ type: ACTIONS.CARGAR_CLIENTE_BD, payload: clienteData }),
    limpiarCliente: () => dispatch({ type: ACTIONS.LIMPIAR_CLIENTE }),
    
    // Función para resetear presupuesto
    resetPresupuesto: () => dispatch({ type: ACTIONS.RESET_PRESUPUESTO }),
    
    // Función para limpiar storage
    limpiarStorage: () => dispatch({ type: ACTIONS.LIMPIAR_STORAGE }),

    // Manejo de trabajos
    handleTrabajoChange: (index, e) => {
      const { name, value } = e.target;
      const newTrabajos = [...state.trabajos];
      newTrabajos[index][name] = name === "cantidad" || name === "precioUnitario" ? Number(value) : value;
      dispatch({ type: ACTIONS.SET_TRABAJOS, payload: newTrabajos });
    },

    addTrabajo: () => {
      const newTrabajos = [...state.trabajos, { concepto: "", cantidad: 1, precioUnitario: 0 }];
      dispatch({ type: ACTIONS.SET_TRABAJOS, payload: newTrabajos });
    },

    removeTrabajo: (index) => {
      const newTrabajos = state.trabajos.filter((_, i) => i !== index);
      dispatch({ type: ACTIONS.SET_TRABAJOS, payload: newTrabajos });
    },

    // Manejo de logo
    handleLogoChange: (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const logoData = event.target.result;
        dispatch({ type: ACTIONS.SET_LOGO, payload: logoData });
      };
      reader.readAsDataURL(file);
    }
  };

  const value = {
    // Estado
    ...state,
    
    // Cálculos
    subtotal,
    ivaAmount,
    total,
    fecha,
    
    // Funciones específicas
    guardarEnHistorial,
    
    // Acciones
    ...actions
  };

  return (
    <PresupuestoContext.Provider value={value}>
      {children}
    </PresupuestoContext.Provider>
  );
}

// Hook personalizado para usar el contexto
export function usePresupuestoContext() {
  const context = useContext(PresupuestoContext);
  if (!context) {
    throw new Error('usePresupuestoContext debe usarse dentro de un PresupuestoProvider');
  }
  return context;
}

export { ACTIONS };