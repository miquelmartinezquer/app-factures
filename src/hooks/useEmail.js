import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation.jsx";

export function useEmail({ titulo, numero, empresa, cliente, trabajos, iva, fecha, logo, setNumero, guardarEnHistorial }) {
  const { t } = useTranslation();
  
  const [emailData, setEmailData] = useState({
    to: "",
    subject: "",
    message: ""
  });
  const [enviandoEmail, setEnviandoEmail] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("");

  const enviarEmail = async () => {
    if (!emailData.to) {
      setMensajeEstado(t('budgets.email.error') + ": " + "Por favor, introduce un email de destinatario");
      return;
    }

    setEnviandoEmail(true);
    setMensajeEstado(t('budgets.email.sending') + "...");

    const budgetData = {
      titulo,
      numero,
      empresa,
      cliente,
      trabajos,
      iva,
      fecha,
      mostrarEmpresa: !!empresa.nombre,
      mostrarCliente: !!(cliente && cliente.nombre),
      logo
    };

    console.log('📤 Enviando al backend:', {
      titulo,
      trabajos: trabajos.length,
      empresa: empresa.nombre || 'Sin configurar',
      cliente: (cliente && cliente.nombre) || 'Sin configurar',
      logo: logo ? `Logo presente (${logo.length} chars)` : 'Sin logo',
      logoPreview: logo ? logo.substring(0, 50) + '...' : 'N/A'
    });

    const emailPayload = {
      budgetData,
      emailData: {
        to: emailData.to,
        subject: emailData.subject || `${titulo} #${numero}`,
        message: emailData.message || `Adjunto encontrará el ${titulo.toLowerCase()} solicitado.`
      }
    };

    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
      const response = await fetch(`${backendUrl}/api/send-budget`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setMensajeEstado(t('budgets.email.success'));
        setNumero(numero + 1);
        // Limpiar datos del email
        setEmailData({ to: "", subject: "", message: "" });
        
        // Guardar en historial si hay función disponible
        if (guardarEnHistorial && typeof guardarEnHistorial === 'function') {
          try {
            guardarEnHistorial('Email enviado');
          } catch (error) {
            console.error('Error guardando en historial:', error);
          }
        }
      } else {
        setMensajeEstado(`${t('budgets.email.error')}: ${result.message}`);
      }
    } catch (error) {
      console.error('Error enviando email:', error);
      setMensajeEstado(`${t('budgets.email.error')}: ${error.message}`);
      
      // Si el error es de conexión, mostrar mensaje específico
      if (error.message.includes('fetch')) {
        setMensajeEstado(`${t('budgets.email.error')}: Servidor no disponible. Verifica que el backend esté ejecutándose en puerto 3001.`);
      }
    } finally {
      setEnviandoEmail(false);
      setTimeout(() => setMensajeEstado(""), 8000);
    }
  };

  return {
    emailData,
    setEmailData,
    enviandoEmail,
    mensajeEstado,
    enviarEmail
  };
}