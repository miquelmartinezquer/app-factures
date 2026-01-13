import { createContext, useContext, useReducer, useEffect } from "react";

// Clave para localStorage
const STORAGE_KEY = 'empresa_config';

// Función para cargar configuración desde localStorage
const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading empresa config from localStorage:', error);
  }
  return null;
};

// Función para guardar configuración en localStorage
const saveToStorage = (config) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Error saving empresa config to localStorage:', error);
  }
};

// Tipos de acciones para el reducer
const ACTIONS = {
  SET_EMPRESA_DATA: 'SET_EMPRESA_DATA',
  SET_MOSTRAR_EMPRESA: 'SET_MOSTRAR_EMPRESA',
  UPDATE_FIELD: 'UPDATE_FIELD',
  RESET_CONFIG: 'RESET_CONFIG'
};

// Estado inicial
const getInitialState = () => {
  const savedConfig = loadFromStorage();
  if (savedConfig) {
    return savedConfig;
  }
  
  return {
    nombre: "",
    nif: "",
    direccion: "",
    poblacion: "",
    codigoPostal: "",
    telefono: "",
    email: "",
    web: "",
    logo: null,
    mostrarEnPresupuestos: true
  };
};

// Reducer para manejar las acciones
function empresaConfigReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_EMPRESA_DATA:
      return { ...state, ...action.payload };
    
    case ACTIONS.SET_MOSTRAR_EMPRESA:
      return { ...state, mostrarEnPresupuestos: action.payload };
    
    case ACTIONS.UPDATE_FIELD:
      return { ...state, [action.field]: action.value };
    
    case ACTIONS.RESET_CONFIG:
      localStorage.removeItem(STORAGE_KEY);
      return getInitialState();
    
    default:
      return state;
  }
}

// Crear el contexto
const EmpresaConfigContext = createContext();

// Provider del contexto
export function EmpresaConfigProvider({ children }) {
  const [config, dispatch] = useReducer(empresaConfigReducer, getInitialState());

  // Efecto para guardar en localStorage cuando cambie la configuración
  useEffect(() => {
    saveToStorage(config);
  }, [config]);

  // Acciones del contexto
  const actions = {
    setEmpresaData: (data) => dispatch({ type: ACTIONS.SET_EMPRESA_DATA, payload: data }),
    setMostrarEmpresa: (mostrar) => dispatch({ type: ACTIONS.SET_MOSTRAR_EMPRESA, payload: mostrar }),
    updateField: (field, value) => dispatch({ type: ACTIONS.UPDATE_FIELD, field, value }),
    resetConfig: () => dispatch({ type: ACTIONS.RESET_CONFIG }),
    
    // Función para obtener datos de empresa formateados para presupuestos
    getEmpresaParaPresupuesto: () => ({
      nombre: config.nombre,
      nif: config.nif,
      direccion: `${config.direccion}${config.poblacion ? ', ' + config.poblacion : ''}${config.codigoPostal ? ' ' + config.codigoPostal : ''}`.trim(),
      telefono: config.telefono,
      email: config.email,
      web: config.web
    }),

    // Función para manejar carga de logo
    handleLogoChange: (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const logoData = event.target.result;
        dispatch({ type: ACTIONS.UPDATE_FIELD, field: 'logo', value: logoData });
      };
      reader.readAsDataURL(file);
    }
  };

  const value = {
    // Estado
    ...config,
    
    // Acciones
    ...actions
  };

  return (
    <EmpresaConfigContext.Provider value={value}>
      {children}
    </EmpresaConfigContext.Provider>
  );
}

// Hook personalizado para usar el contexto
export function useEmpresaConfig() {
  const context = useContext(EmpresaConfigContext);
  if (!context) {
    throw new Error('useEmpresaConfig debe usarse dentro de un EmpresaConfigProvider');
  }
  return context;
}

export { ACTIONS };