import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function usePDF({ titulo, numero, empresa, cliente, trabajos, iva, logo, subtotal, ivaAmount, total, fecha, setNumero, guardarEnHistorial }) {
  
  const generarPDF = () => {
    // Si hay logo, calcula la proporción adecuada usando Promise
    if (logo) {
      const img = new window.Image();
      img.onload = function () {
        console.log('🖼️ Dimensiones originales del logo:', img.width, 'x', img.height);
        
        // Calcular dimensiones proporcionales del logo
        const maxLogoWidth = 50;  // Ancho máximo del logo
        const maxLogoHeight = 30; // Altura máxima del logo
        
        // Calcular ratio de aspecto
        const aspectRatio = img.width / img.height;
        console.log('📐 Ratio de aspecto:', aspectRatio);
        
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
        drawPDF(logoWidth, logoHeight);
      };
      img.src = logo;
    } else {
      drawPDF(0, 0);
    }

    function drawPDF(logoWidth, logoHeight) {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 14;
      let y = margin;

      // Logo centrado con proporciones mejoradas
      if (logo && logoWidth > 0) {
        const logoX = (pageWidth - logoWidth) / 2;
        doc.addImage(logo, "PNG", logoX, y, logoWidth, logoHeight);
        y += logoHeight + 8; // Más espacio después del logo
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
      doc.text(`Fecha: ${fecha}`, pageWidth - margin, y, { align: "right" });
      y += 8;

      // Empresa y Cliente en tarjetas
      const tieneEmpresa = !!empresa.nombre;
      const tieneCliente = !!(cliente && cliente.nombre);
      
      if (tieneEmpresa || tieneCliente) {
        doc.setFillColor(240, 240, 255);
        doc.roundedRect(margin, y, (pageWidth - margin * 2) / 2 - 2, 28, 3, 3, "F");
        doc.roundedRect(pageWidth / 2 + 2, y, (pageWidth - margin * 2) / 2 - 2, 28, 3, 3, "F");
        doc.setFontSize(11);
        doc.setTextColor(60, 60, 120);
        if (tieneEmpresa) {
          doc.text("Empresa", margin + 3, y + 6);
          doc.setFontSize(9);
          doc.setTextColor(50, 50, 50);
          doc.text(`Nombre: ${empresa.nombre}`, margin + 3, y + 12);
          doc.text(`NIF: ${empresa.nif}`, margin + 3, y + 17);
          doc.text(`Dirección: ${empresa.direccion}`, margin + 3, y + 22);
          doc.text(`Teléfono: ${empresa.telefono}`, margin + 3, y + 27);
        }
        if (tieneCliente) {
          doc.setFontSize(11);
          doc.setTextColor(60, 60, 120);
          doc.text("Cliente", pageWidth / 2 + 5, y + 6);
          doc.setFontSize(9);
          doc.setTextColor(50, 50, 50);
          doc.text(`Nombre: ${cliente.nombre}`, pageWidth / 2 + 5, y + 12);
          doc.text(`NIF: ${cliente.nif}`, pageWidth / 2 + 5, y + 17);
          doc.text(`Dirección: ${cliente.direccion}`, pageWidth / 2 + 5, y + 22);
          doc.text(`Teléfono: ${cliente.telefono}`, pageWidth / 2 + 5, y + 27);
        }
        y += 32;
      }

      // Tabla de trabajos
      autoTable(doc, {
        head: [["Concepto", "Cantidad", "Precio Unitario (€)", "Total (€)"]],
        body: trabajos.map((trabajo) => [
          trabajo.concepto,
          trabajo.cantidad,
          trabajo.precioUnitario.toFixed(2),
          (trabajo.cantidad * trabajo.precioUnitario).toFixed(2),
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

      const finalY = doc.lastAutoTable.finalY || y + 10;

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

      doc.save(`p_${numero}.pdf`);
      setNumero(numero + 1);
      
      // Guardar en historial si hay función disponible
      console.log('🔍 Verificando guardarEnHistorial:', guardarEnHistorial);
      console.log('🔍 Tipo de guardarEnHistorial:', typeof guardarEnHistorial);
      
      if (guardarEnHistorial && typeof guardarEnHistorial === 'function') {
        try {
          console.log('💾 Llamando a guardarEnHistorial...');
          guardarEnHistorial('PDF generado');
          console.log('✅ PDF guardado en historial exitosamente');
        } catch (error) {
          console.error('❌ Error guardando en historial:', error);
        }
      } else {
        console.warn('⚠️ guardarEnHistorial no está disponible o no es una función');
      }
    }
  };

  return { generarPDF };
}