import { useState, useEffect } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";

export function usePresupuesto() {
  const { t } = useTranslation();
  
  // Estados del presupuesto
  const [titulo, setTitulo] = useState("");
  const [numero, setNumero] = useState(1);
  const [empresa, setEmpresa] = useState({
    nombre: "",
    nif: "",
    direccion: "",
    telefono: "",
  });
  const [cliente, setCliente] = useState({
    nombre: "",
    nif: "",
    direccion: "",
    telefono: "",
  });
  const [trabajos, setTrabajos] = useState([{ concepto: "", cantidad: 1, precioUnitario: 0 }]);
  const [iva, setIva] = useState(21);
  const [logo, setLogo] = useState(null);

  // Inicializar título traducido
  useEffect(() => {
    if (t && !titulo) {
      setTitulo(t('budgets.title'));
    }
  }, [t, titulo]);

  // Cálculos
  const subtotal = trabajos.reduce((acc, t) => acc + t.cantidad * t.precioUnitario, 0);
  const ivaAmount = (subtotal * iva) / 100;
  const total = subtotal + ivaAmount;
  const fecha = new Date().toLocaleDateString();

  // Manejo de trabajos
  const handleTrabajoChange = (index, e) => {
    const { name, value } = e.target;
    const newTrabajos = [...trabajos];
    newTrabajos[index][name] = name === "cantidad" || name === "precioUnitario" ? Number(value) : value;
    setTrabajos(newTrabajos);
  };

  const addTrabajo = () => setTrabajos([...trabajos, { concepto: "", cantidad: 1, precioUnitario: 0 }]);
  const removeTrabajo = (index) => setTrabajos(trabajos.filter((_, i) => i !== index));

  // Manejo de logo
  const handleLogoChange = (e) => {
    console.log('🔥 Logo change event:', e.target.files);
    
    const file = e.target.files?.[0];
    if (!file) {
      console.log('❌ No file selected');
      return;
    }

    console.log('📁 File selected:', file.name, file.size, file.type);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const logoData = event.target.result;
      console.log('✅ Logo loaded:', logoData.length, 'chars');
      setLogo(logoData);
    };
    
    reader.readAsDataURL(file);
  };

  // Cargar datos de cliente desde la base de datos
  const cargarClienteDesdeDB = (clienteData) => {
    if (clienteData) {
      setCliente({
        nombre: clienteData.nombre || "",
        nif: clienteData.nif || "",
        direccion: `${clienteData.direccion || ""}, ${clienteData.poblacion || ""} ${clienteData.codigoPostal || ""}`.trim(),
        telefono: clienteData.telefono || "",
        email: clienteData.email || "",
        contacto: clienteData.contacto || ""
      });
    }
  };

  // Limpiar datos de cliente
  const limpiarCliente = () => {
    setCliente({
      nombre: "",
      nif: "",
      direccion: "",
      telefono: "",
      email: "",
      contacto: ""
    });
  };

  return {
    titulo, setTitulo,
    numero, setNumero,
    empresa, setEmpresa,
    cliente, setCliente,
    trabajos, setTrabajos,
    iva, setIva,
    logo, setLogo,
    subtotal,
    ivaAmount,
    total,
    fecha,
    handleTrabajoChange,
    addTrabajo,
    removeTrabajo,
    handleLogoChange,
    cargarClienteDesdeDB,
    limpiarCliente
  };
}