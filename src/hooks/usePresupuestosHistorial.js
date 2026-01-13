import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'presupuestos_historial';

export function usePresupuestosHistorial() {
  const [historial, setHistorial] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  // Función para forzar recarga del historial
  const refrescarHistorial = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);

  // Función para leer historial directamente de localStorage
  const leerHistorialDirecto = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Error leyendo historial de localStorage:', error);
      return {};
    }
  }, []);

  // Cargar historial desde localStorage al inicializar y cuando refreshKey cambie
  useEffect(() => {
    const historialActual = leerHistorialDirecto();
    console.log('🔄 Cargando historial desde localStorage:', historialActual);
    setHistorial(historialActual);
  }, [refreshKey, leerHistorialDirecto]);

  // Listener para eventos de actualización del historial
  useEffect(() => {
    const handleHistorialActualizado = () => {
      console.log('🔔 Evento historialActualizado recibido');
      refrescarHistorial();
    };

    window.addEventListener('historialActualizado', handleHistorialActualizado);
    
    return () => {
      window.removeEventListener('historialActualizado', handleHistorialActualizado);
    };
  }, [refrescarHistorial]);

  // Guardar un presupuesto en el historial de un cliente
  const guardarPresupuesto = (clienteId, presupuestoData) => {
    console.log('📦 usePresupuestosHistorial - guardarPresupuesto llamado');
    console.log('👤 Cliente ID:', clienteId);
    console.log('📄 Datos del presupuesto:', presupuestoData);
    
    if (!clienteId || !presupuestoData) {
      console.warn('⚠️ No se puede guardar: clienteId o presupuestoData faltantes');
      return;
    }

    const nuevoPresupuesto = {
      id: Date.now(), // ID único basado en timestamp
      fecha: new Date().toISOString(),
      numero: presupuestoData.numero,
      titulo: presupuestoData.titulo,
      subtotal: presupuestoData.subtotal,
      iva: presupuestoData.iva,
      ivaAmount: presupuestoData.ivaAmount,
      total: presupuestoData.total,
      trabajos: presupuestoData.trabajos,
      cliente: presupuestoData.cliente,
      empresa: presupuestoData.empresa,
      accion: presupuestoData.accion || 'PDF generado' // 'PDF generado', 'Email enviado', etc.
    };

    console.log('🆕 Nuevo presupuesto creado:', nuevoPresupuesto);

    setHistorial(prev => {
      const nuevoHistorial = {
        ...prev,
        [clienteId]: [
          ...(prev[clienteId] || []),
          nuevoPresupuesto
        ].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)) // Más recientes primero
      };
      console.log('📊 Historial actualizado:', nuevoHistorial);
      
      // Guardar en localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevoHistorial));
      } catch (error) {
        console.error('Error guardando en localStorage:', error);
      }
      
      return nuevoHistorial;
    });

    // Forzar actualización en todos los hooks
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('historialActualizado'));
    }, 100);

    return nuevoPresupuesto.id;
  };

  // Obtener presupuestos de un cliente específico
  const obtenerPresupuestosCliente = (clienteId) => {
    // Usar historial del estado local, o leer directamente de localStorage como backup
    let historialActual = historial;
    if (Object.keys(historialActual).length === 0) {
      historialActual = leerHistorialDirecto();
    }
    return historialActual[clienteId] || [];
  };

  // Obtener estadísticas de un cliente
  const obtenerEstadisticasCliente = (clienteId) => {
    console.log('📊 obtenerEstadisticasCliente llamado para:', clienteId);
    
    // Usar historial del estado local, o leer directamente de localStorage como backup
    let historialActual = historial;
    if (Object.keys(historialActual).length === 0) {
      console.log('📚 Historial local vacío, leyendo de localStorage...');
      historialActual = leerHistorialDirecto();
    }
    
    console.log('📚 Historial usado para estadísticas:', historialActual);
    const presupuestos = historialActual[clienteId] || [];
    console.log('📄 Presupuestos encontrados:', presupuestos);
    
    const estadisticas = {
      total: presupuestos.length,
      totalFacturado: presupuestos.reduce((sum, p) => sum + (p.total || 0), 0),
      ultimoPresupuesto: presupuestos[0]?.fecha || null,
      promedioPresupuesto: presupuestos.length > 0 
        ? presupuestos.reduce((sum, p) => sum + (p.total || 0), 0) / presupuestos.length 
        : 0
    };
    
    console.log('📈 Estadísticas calculadas:', estadisticas);
    return estadisticas;
  };

  // Eliminar un presupuesto específico
  const eliminarPresupuesto = (clienteId, presupuestoId) => {
    console.log('🗑️ Eliminando presupuesto:', presupuestoId, 'del cliente:', clienteId);
    
    setHistorial(prev => {
      const nuevoHistorial = {
        ...prev,
        [clienteId]: (prev[clienteId] || []).filter(p => p.id !== presupuestoId)
      };
      
      console.log('📊 Historial después de eliminar:', nuevoHistorial);
      
      // Guardar en localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevoHistorial));
        console.log('💾 Historial guardado en localStorage después de eliminar');
      } catch (error) {
        console.error('Error guardando en localStorage después de eliminar:', error);
      }
      
      return nuevoHistorial;
    });

    // Forzar actualización en todos los hooks
    setTimeout(() => {
      console.log('🔔 Disparando evento historialActualizado después de eliminar');
      window.dispatchEvent(new CustomEvent('historialActualizado'));
    }, 100);
  };

  // Obtener todos los presupuestos (para estadísticas globales)
  const obtenerTodosPresupuestos = () => {
    return Object.values(historial).flat();
  };

  // Limpiar historial de un cliente
  const limpiarHistorialCliente = (clienteId) => {
    setHistorial(prev => {
      const nuevo = { ...prev };
      delete nuevo[clienteId];
      return nuevo;
    });
  };

  // Limpiar todo el historial
  const limpiarTodoHistorial = () => {
    setHistorial({});
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    historial,
    guardarPresupuesto,
    obtenerPresupuestosCliente,
    obtenerEstadisticasCliente,
    eliminarPresupuesto,
    obtenerTodosPresupuestos,
    limpiarHistorialCliente,
    limpiarTodoHistorial
  };
}