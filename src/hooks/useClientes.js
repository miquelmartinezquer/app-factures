import { useState, useEffect } from "react";

// Datos de ejemplo para desarrollo
const clientesEjemplo = [
  {
    id: "1",
    nombre: "Acme Solutions S.L.",
    nif: "B12345678",
    direccion: "Carrer de la Innovació, 15",
    poblacion: "Barcelona",
    codigoPostal: "08001",
    telefono: "+34 93 123 45 67",
    email: "info@acmesolutions.com",
    contacto: "María García",
    fechaCreacion: "2025-01-15T10:30:00.000Z",
    fechaActualizacion: "2025-01-15T10:30:00.000Z"
  },
  {
    id: "2",
    nombre: "TechnoVentures BCN",
    nif: "B87654321",
    direccion: "Avinguda Diagonal, 425",
    poblacion: "Barcelona",
    codigoPostal: "08028",
    telefono: "+34 93 987 65 43",
    email: "contacto@technoventures.es",
    contacto: "Carlos Rodríguez",
    fechaCreacion: "2025-02-10T14:20:00.000Z",
    fechaActualizacion: "2025-03-05T09:15:00.000Z"
  },
  {
    id: "3",
    nombre: "Global Consulting Group",
    nif: "B11223344",
    direccion: "Passeig de Gràcia, 78",
    poblacion: "Barcelona",
    codigoPostal: "08008",
    telefono: "+34 93 456 78 90",
    email: "admin@globalconsulting.com",
    contacto: "Ana Martínez",
    fechaCreacion: "2025-01-22T16:45:00.000Z",
    fechaActualizacion: "2025-02-28T11:30:00.000Z"
  },
  {
    id: "4",
    nombre: "Startup Innovation Hub",
    nif: "B99887766",
    direccion: "Carrer del Comerç, 22",
    poblacion: "Barcelona",
    codigoPostal: "08003",
    telefono: "+34 93 321 09 87",
    email: "hello@innovationhub.cat",
    contacto: "Jordi López",
    fechaCreacion: "2025-03-01T08:00:00.000Z",
    fechaActualizacion: "2025-03-01T08:00:00.000Z"
  },
  {
    id: "5",
    nombre: "Digital Marketing Pro",
    nif: "B55443322",
    direccion: "Rambla Catalunya, 95",
    poblacion: "Barcelona",
    codigoPostal: "08007",
    telefono: "+34 93 654 32 10",
    email: "info@digitalmarketingpro.es",
    contacto: "Laura Fernández",
    fechaCreacion: "2025-02-18T12:15:00.000Z",
    fechaActualizacion: "2025-03-10T15:45:00.000Z"
  }
];

export function useClientes() {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [inicializado, setInicializado] = useState(false);

  // Cargar clientes del localStorage al inicializar
  useEffect(() => {
    const clientesGuardados = localStorage.getItem('clientes');
    if (clientesGuardados) {
      try {
        const clientesParseados = JSON.parse(clientesGuardados);
        setClientes(clientesParseados);
      } catch (error) {
        console.error('Error al cargar clientes:', error);
        setClientes(clientesEjemplo); // Cargar datos de ejemplo si hay error
      }
    } else {
      // Si no hay clientes guardados, cargar datos de ejemplo
      setClientes(clientesEjemplo);
    }
    setInicializado(true);
  }, []);

  // Guardar clientes en localStorage cuando cambien (solo después de inicializar)
  useEffect(() => {
    if (inicializado && clientes.length >= 0) {
      localStorage.setItem('clientes', JSON.stringify(clientes));
    }
  }, [clientes, inicializado]);

  // Crear nuevo cliente
  const crearCliente = (nuevoCliente) => {
    const clienteConId = {
      ...nuevoCliente,
      id: Date.now().toString(),
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    };
    
    setClientes(prev => [...prev, clienteConId]);
    return clienteConId;
  };

  // Actualizar cliente existente
  const actualizarCliente = (id, datosActualizados) => {
    setClientes(prev => prev.map(cliente => 
      cliente.id === id 
        ? { 
            ...cliente, 
            ...datosActualizados, 
            fechaActualizacion: new Date().toISOString() 
          }
        : cliente
    ));
  };

  // Eliminar cliente
  const eliminarCliente = (id) => {
    setClientes(prev => prev.filter(cliente => cliente.id !== id));
    if (clienteSeleccionado?.id === id) {
      setClienteSeleccionado(null);
      setModoEdicion(false);
    }
  };

  // Buscar cliente por ID
  const obtenerClientePorId = (id) => {
    return clientes.find(cliente => cliente.id === id);
  };

  // Buscar clientes por nombre o NIF
  const buscarClientes = (termino) => {
    if (!termino) return clientes;
    
    const terminoLower = termino.toLowerCase();
    return clientes.filter(cliente => 
      cliente.nombre.toLowerCase().includes(terminoLower) ||
      cliente.nif.toLowerCase().includes(terminoLower) ||
      cliente.direccion.toLowerCase().includes(terminoLower)
    );
  };

  // Seleccionar cliente para edición
  const seleccionarCliente = (cliente) => {
    setClienteSeleccionado(cliente);
    setModoEdicion(true);
  };

  // Limpiar selección
  const limpiarSeleccion = () => {
    setClienteSeleccionado(null);
    setModoEdicion(false);
  };

  // Iniciar modo creación
  const iniciarCreacion = () => {
    setClienteSeleccionado(null);
    setModoEdicion(true);
  };

  // Resetear base de datos con datos de ejemplo
  const resetearBaseDatos = () => {
    setClientes(clientesEjemplo);
    localStorage.setItem('clientes', JSON.stringify(clientesEjemplo));
    limpiarSeleccion();
  };

  // Limpiar toda la base de datos
  const limpiarBaseDatos = () => {
    setClientes([]);
    localStorage.removeItem('clientes');
    limpiarSeleccion();
  };

  return {
    clientes,
    clienteSeleccionado,
    modoEdicion,
    crearCliente,
    actualizarCliente,
    eliminarCliente,
    obtenerClientePorId,
    buscarClientes,
    seleccionarCliente,
    limpiarSeleccion,
    iniciarCreacion,
    setModoEdicion,
    resetearBaseDatos,
    limpiarBaseDatos
  };
}