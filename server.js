import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

// Configurar variables de entorno
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir archivos estáticos de React
app.use(express.static(join(__dirname, 'dist')));

// Configuración de Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Función para generar PDF (idéntica al frontend)
const generatePDF = (budgetData) => {
  const {
    titulo = 'Presupuesto',
    numero = 1,
    empresa = {},
    cliente = {},
    trabajos = [],
    iva = 21,
    fecha,
    mostrarEmpresa = true,
    mostrarCliente = true,
    logo = null
  } = budgetData;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  let y = margin;

  // Calcular totales
  const subtotal = trabajos.reduce((acc, t) => acc + (t.cantidad * t.precioUnitario), 0);
  const ivaAmount = (subtotal * iva) / 100;
  const total = subtotal + ivaAmount;

  // Logo centrado (si existe) con proporciones mejoradas
  if (logo && typeof logo === 'string' && logo.startsWith('data:image/')) {
    try {
      console.log('🖼️ Procesando logo...');
      console.log(`📊 Logo recibido: ${logo.length} caracteres`);
      console.log(`🔍 Tipo de imagen: ${logo.substring(0, 50)}`);
      
      // Extraer dimensiones reales de la imagen base64
      const getImageDimensions = (dataUrl) => {
        try {
          const base64Data = dataUrl.split(',')[1];
          if (!base64Data) {
            console.log('⚠️ No se encontraron datos base64');
            return { width: 100, height: 60 };
          }
          
          const buffer = Buffer.from(base64Data, 'base64');
          console.log(`📏 Buffer del logo: ${buffer.length} bytes`);
          
          // Para PNG
          if (dataUrl.includes('data:image/png')) {
            if (buffer.length > 24) {
              const width = buffer.readUInt32BE(16);
              const height = buffer.readUInt32BE(20);
              console.log(`🖼️ PNG detectado: ${width}x${height}`);
              return { width, height };
            }
          }
          // Para JPEG - buscar marcadores SOF
          else if (dataUrl.includes('data:image/jpeg') || dataUrl.includes('data:image/jpg')) {
            let offset = 2; // Saltar SOI marker
            while (offset < buffer.length) {
              const marker = buffer.readUInt16BE(offset);
              if (marker >= 0xFFC0 && marker <= 0xFFC3) { // SOF markers
                const height = buffer.readUInt16BE(offset + 5);
                const width = buffer.readUInt16BE(offset + 7);
                console.log(`🖼️ JPEG detectado: ${width}x${height}`);
                return { width, height };
              }
              const length = buffer.readUInt16BE(offset + 2);
              offset += length + 2;
            }
          }
          
          // Fallback si no se puede determinar
          console.log('⚠️ Usando dimensiones por defecto');
          return { width: 100, height: 60 };
        } catch (err) {
          console.log('⚠️ Error extrayendo dimensiones:', err.message);
          return { width: 100, height: 60 };
        }
      };

      const { width: imgWidth, height: imgHeight } = getImageDimensions(logo);
      console.log('🖼️ Dimensiones originales del logo:', imgWidth, 'x', imgHeight);
      
      const maxLogoWidth = 50;  // Ancho máximo del logo
      const maxLogoHeight = 30; // Altura máxima del logo
      
      // Calcular ratio de aspecto real
      const aspectRatio = imgWidth / imgHeight;
      console.log('📐 Ratio de aspecto real:', aspectRatio);
      
      let logoWidth, logoHeight;
      
      // Ajustar por el lado que sea más restrictivo
      if (aspectRatio > (maxLogoWidth / maxLogoHeight)) {
        // La imagen es más ancha proporcionalmente, limitar por ancho
        logoWidth = maxLogoWidth;
        logoHeight = maxLogoWidth / aspectRatio;
      } else {
        // La imagen es más alta proporcionalmente, limitar por altura
        logoHeight = maxLogoHeight;
        logoWidth = maxLogoHeight * aspectRatio;
      }
      
      console.log('📏 Dimensiones calculadas:', logoWidth, 'x', logoHeight);
      
      const logoX = (pageWidth - logoWidth) / 2;
      
      // Determinar el formato de la imagen
      let format = 'PNG';
      if (logo.includes('data:image/jpeg') || logo.includes('data:image/jpg')) {
        format = 'JPEG';
      } else if (logo.includes('data:image/webp')) {
        format = 'WEBP';
      }
      
      console.log(`🎨 Añadiendo imagen en formato: ${format}`);
      console.log(`📍 Posición: x=${logoX}, y=${y}, w=${logoWidth}, h=${logoHeight}`);
      
      doc.addImage(logo, format, logoX, y, logoWidth, logoHeight);
      y += logoHeight + 8; // Más espacio después del logo
      console.log('✅ Logo añadido correctamente con proporciones reales');
      
    } catch (error) {
      console.log('⚠️ Error añadiendo logo:', error.message);
      console.log('🔍 Stack trace:', error.stack);
      // Continuar sin logo si hay error
    }
  } else if (logo) {
    console.log('⚠️ Logo no es una URL de datos válida:', typeof logo, logo ? logo.substring(0, 50) : 'null');
  } else {
    console.log('ℹ️ Sin logo para procesar');
  }

  // Título centrado
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 90);
  doc.text(titulo, pageWidth / 2, y, { align: "center" });
  y += 10;

  // ID y fecha
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`ID: ${numero}`, margin, y);
  doc.text(`Fecha: ${fecha || new Date().toLocaleDateString()}`, pageWidth - margin, y, { align: "right" });
  y += 8;

  // Empresa y Cliente en tarjetas
  if (mostrarEmpresa || mostrarCliente) {
    doc.setFillColor(240, 240, 255);
    doc.roundedRect(margin, y, (pageWidth - margin * 2) / 2 - 2, 28, 3, 3, "F");
    doc.roundedRect(pageWidth / 2 + 2, y, (pageWidth - margin * 2) / 2 - 2, 28, 3, 3, "F");
    
    if (mostrarEmpresa) {
      doc.setFontSize(11);
      doc.setTextColor(60, 60, 120);
      doc.text("Empresa", margin + 3, y + 6);
      doc.setFontSize(9);
      doc.setTextColor(50, 50, 50);
      doc.text(`Nombre: ${empresa.nombre || ''}`, margin + 3, y + 12);
      doc.text(`NIF: ${empresa.nif || ''}`, margin + 3, y + 17);
      doc.text(`Dirección: ${empresa.direccion || ''}`, margin + 3, y + 22);
      doc.text(`Teléfono: ${empresa.telefono || ''}`, margin + 3, y + 27);
    }
    
    if (mostrarCliente) {
      doc.setFontSize(11);
      doc.setTextColor(60, 60, 120);
      doc.text("Cliente", pageWidth / 2 + 5, y + 6);
      doc.setFontSize(9);
      doc.setTextColor(50, 50, 50);
      doc.text(`Nombre: ${cliente.nombre || ''}`, pageWidth / 2 + 5, y + 12);
      doc.text(`NIF: ${cliente.nif || ''}`, pageWidth / 2 + 5, y + 17);
      doc.text(`Dirección: ${cliente.direccion || ''}`, pageWidth / 2 + 5, y + 22);
      doc.text(`Teléfono: ${cliente.telefono || ''}`, pageWidth / 2 + 5, y + 27);
    }
    y += 32;
  }

  // Tabla de trabajos
  if (trabajos.length > 0) {
    autoTable(doc, {
      head: [["Concepto", "Cantidad", "Precio Unitario (€)", "Total (€)"]],
      body: trabajos.map((t) => [
        t.concepto,
        t.cantidad,
        t.precioUnitario.toFixed(2),
        (t.cantidad * t.precioUnitario).toFixed(2),
      ]),
      startY: y,
      theme: "grid",
      headStyles: { fillColor: [80, 80, 160], textColor: 255, fontStyle: "bold" },
      styles: { fontSize: 10, cellPadding: 3 },
      alternateRowStyles: { fillColor: [245, 245, 255] },
      tableWidth: 'auto',
      margin: { left: margin, right: margin },
      columnStyles: {
        0: { cellWidth: 'auto' },
        1: { cellWidth: 'auto', halign: "center" },
        2: { cellWidth: 'auto', halign: "right" },
        3: { cellWidth: 'auto', halign: "right" },
      },
    });
  }

  const finalY = doc.lastAutoTable?.finalY || y + 10;

  // Totales en caja
  doc.setFillColor(230, 255, 230);
  doc.roundedRect(pageWidth - 80, finalY + 6, 66, 22, 3, 3, "F");
  doc.setFontSize(11);
  doc.setTextColor(30, 90, 30);
  doc.text(`Subtotal: ${subtotal.toFixed(2)} €`, pageWidth - 77, finalY + 13);
  doc.text(`IVA (${iva}%): ${ivaAmount.toFixed(2)} €`, pageWidth - 77, finalY + 19);
  doc.setFontSize(13);
  doc.setTextColor(20, 120, 20);
  doc.text(`Total: ${total.toFixed(2)} €`, pageWidth - 77, finalY + 26);

  return doc.output('arraybuffer');
};

// Endpoint para enviar presupuesto por email
app.post('/api/send-budget', async (req, res) => {
  try {
    console.log('📧 Iniciando envío de email...');
    const { budgetData, emailData } = req.body;
    
    console.log('📝 Datos recibidos:', {
      email: emailData?.to,
      titulo: budgetData?.titulo,
      trabajos: budgetData?.trabajos?.length || 0,
      logo: budgetData?.logo ? `Logo presente (${budgetData.logo.length} chars)` : 'Sin logo',
      logoType: budgetData?.logo ? budgetData.logo.substring(0, 30) + '...' : 'N/A',
      logoStartsWith: budgetData?.logo ? `Inicia con: ${budgetData.logo.substring(0, 20)}` : 'N/A',
      mostrarEmpresa: budgetData?.mostrarEmpresa,
      mostrarCliente: budgetData?.mostrarCliente
    });
    
    if (!emailData || !emailData.to) {
      console.log('❌ Error: Email de destinatario faltante');
      return res.status(400).json({ 
        success: false, 
        message: 'Email de destinatario requerido' 
      });
    }

    console.log('🔄 Generando PDF...');
    // Generar PDF
    const pdfBuffer = generatePDF(budgetData);
    console.log('✅ PDF generado correctamente');

    console.log('📮 Configurando email...');
    // Configurar email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: emailData.to,
      subject: emailData.subject || `${budgetData.titulo || 'Presupuesto'} #${budgetData.numero || 1}`,
      text: emailData.message || 'Adjunto encontrará el presupuesto solicitado.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">${budgetData.titulo || 'Presupuesto'} #${budgetData.numero || 1}</h2>
          <p>${emailData.message || 'Adjunto encontrará el presupuesto solicitado.'}</p>
          ${budgetData.empresa?.nombre ? `
            <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-radius: 5px;">
              <h3 style="margin-top: 0; color: #555;">Datos de la empresa:</h3>
              <p><strong>Nombre:</strong> ${budgetData.empresa.nombre}</p>
              ${budgetData.empresa.nif ? `<p><strong>NIF:</strong> ${budgetData.empresa.nif}</p>` : ''}
              ${budgetData.empresa.telefono ? `<p><strong>Teléfono:</strong> ${budgetData.empresa.telefono}</p>` : ''}
            </div>
          ` : ''}
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            Este es un mensaje automático. Por favor, no responda a este email.
          </p>
        </div>
      `,
      attachments: [
        {
          filename: `${budgetData.titulo || 'Presupuesto'}_${budgetData.numero || 1}.pdf`,
          content: Buffer.from(pdfBuffer),
          contentType: 'application/pdf'
        }
      ]
    };

    console.log('🚀 Enviando email a:', emailData.to);
    // Enviar email
    await transporter.sendMail(mailOptions);
    console.log('✅ Email enviado exitosamente');

    res.json({
      success: true,
      message: 'Presupuesto enviado exitosamente por email'
    });

  } catch (error) {
    console.error('❌ Error completo enviando email:', error);
    console.error('❌ Detalles del error:', {
      message: error.message,
      code: error.code,
      response: error.response,
      responseCode: error.responseCode
    });
    
    res.status(500).json({
      success: false,
      message: 'Error al enviar el email',
      error: error.message,
      details: error.code || 'Error desconocido'
    });
  }
});

// Endpoint para verificar configuración de email
app.get('/api/email-config', (req, res) => {
  res.json({
    configured: !!(process.env.EMAIL_USER && process.env.EMAIL_PASSWORD),
    service: process.env.EMAIL_SERVICE || 'gmail'
  });
});

// Endpoint para probar conexión de email
app.post('/api/test-email', async (req, res) => {
  try {
    console.log('🧪 Probando conexión de email...');
    
    // Verificar conexión
    await transporter.verify();
    console.log('✅ Conexión SMTP verificada correctamente');
    
    res.json({
      success: true,
      message: 'Conexión de email verificada correctamente'
    });
    
  } catch (error) {
    console.error('❌ Error en verificación SMTP:', error);
    res.status(500).json({
      success: false,
      message: 'Error de conexión SMTP',
      error: error.message,
      code: error.code
    });
  }
});

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Servir la aplicación React para todas las rutas no API
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📧 Email configurado: ${!!(process.env.EMAIL_USER && process.env.EMAIL_PASSWORD)}`);
});

export default app;