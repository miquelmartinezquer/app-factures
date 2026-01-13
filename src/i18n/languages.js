// Sistema de internacionalización (i18n)
// Aquí definimos todos los textos en diferentes idiomas

export const languages = {
  es: {
    name: 'Español',
    flag: '🇪🇸',
    translations: {
      // Sistema general
      system: {
        title: 'Sistema de Gestión',
        loading: 'Cargando...',
        welcome: 'Bienvenido',
        logout: 'Cerrar Sesión',
        back: 'Volver',
        backToMenu: 'Volver al Menú',
        mainMenu: 'Menú Principal',
        selectOption: 'Selecciona una opción',
        clickToAccess: 'Haz clic para acceder',
        viewNotFound: 'Vista no encontrada',
        cancel: 'Cancelar',
        save: 'Guardar',
        systemStatus: 'Estado del Sistema',
        activeModules: 'Módulos Activos',
        inDevelopment: 'En Desarrollo',
        accessLevel: 'Nivel de Acceso',
        comingSoon: 'Próximamente'
      },

      // Menú principal
      menu: {
        budgets: {
          title: 'Presupuestos',
          description: 'Crear y gestionar presupuestos'
        },
        clients: {
          title: 'Lista Clientes',
          description: 'Gestionar base de datos de clientes'
        },
        invoices: {
          title: 'Facturas',
          description: 'Crear y gestionar facturas'
        },
        config: {
          title: 'Configuración',
          description: 'Configuración de cuenta y empresa'
        }
      },

      // Presupuestos
      budgets: {
        title: 'Presupuestos',
        new: 'Nuevo Presupuesto',
        list: 'Lista de Presupuestos',
        edit: 'Editar Presupuesto',
        delete: 'Eliminar Presupuesto',
        duplicate: 'Duplicar',
        preview: 'Vista Previa',
        generate: 'Generar',
        save: 'Guardar',
        cancel: 'Cancelar',
        configuration: 'Configuración',
        
        // Campos del formulario
        fields: {
          title: 'Título',
          logo: 'Logo de la empresa',
          logoStatus: 'Estado del logo',
          logoLoaded: 'Cargado',
          noLogo: 'Sin logo',
          iva: 'IVA (%)',
          works: 'Trabajos',
          addWork: 'Añadir trabajo',
          concept: 'Concepto',
          quantity: 'Cantidad',
          price: 'Precio',
          remove: 'Eliminar'
        },
        
        // Empresa y cliente
        company: {
          title: 'Empresa',
          configure: 'Configurar Empresa',
          name: 'Nombre de la Empresa',
          nif: 'NIF/CIF',
          address: 'Dirección',
          phone: 'Teléfono',
          email: 'Email',
          website: 'Sitio Web',
          logo: 'Logo',
          previewTitle: 'Empresa',
          placeholders: {
            name: 'Ej: Mi Empresa S.L.',
            nif: 'Ej: B12345678',
            address: 'Ej: Calle Principal 123, 28001 Madrid',
            phone: 'Ej: +34 123 456 789'
          }
        },
        
        client: {
          title: 'Cliente',
          configure: 'Configurar Cliente',
          name: 'Nombre del Cliente',
          nif: 'NIF/CIF',
          address: 'Dirección',
          phone: 'Teléfono',
          email: 'Email',
          previewTitle: 'Cliente',
          placeholders: {
            name: 'Ej: Cliente S.A.',
            nif: 'Ej: A87654321',
            address: 'Ej: Avenida Ejemplo 456, 08001 Barcelona',
            phone: 'Ej: +34 987 654 321'
          }
        },
        
        // Tabla de trabajos
        table: {
          concept: 'Concepto',
          quantity: 'Cantidad',
          quantityShort: 'Cant.',
          price: 'Precio',
          priceUnit: 'Precio (€)',
          total: 'Total',
          subtotal: 'Subtotal',
          totalAmount: 'Total'
        },
        
        // Acciones
        actions: {
          downloadPDF: 'Descargar PDF',
          sendEmail: 'Enviar Email',
          save: 'Guardar',
          cancel: 'Cancelar',
          configure: 'Configurar'
        },
        
        // Email
        email: {
          title: 'Enviar Presupuesto por Email',
          to: 'Destinatario',
          subject: 'Asunto',
          message: 'Mensaje',
          send: 'Enviar',
          sending: 'Enviando...',
          preview: 'Vista previa del PDF que se enviará',
          success: '✅ Email enviado correctamente',
          error: '❌ Error al enviar email',
          placeholders: {
            to: 'cliente@ejemplo.com',
            subject: 'Presupuesto - ',
            message: 'Adjunto encontrará el presupuesto solicitado...'
          }
        },
        
        // Estados y mensajes
        messages: {
          logoLoaded: 'Cargado',
          noLogo: 'Sin logo',
          chars: 'caracteres',
          emailInDevelopment: 'Función de email en desarrollo - Requiere configuración de servidor',
          emailTip: 'Tip: Puedes usar "Descargar PDF" para obtener el archivo y enviarlo manualmente'
        },
        
        items: {
          title: 'Productos/Servicios',
          add: 'Agregar Item',
          description: 'Descripción',
          quantity: 'Cantidad',
          unitPrice: 'Precio Unitario',
          total: 'Total'
        },
        summary: {
          subtotal: 'Subtotal',
          tax: 'IVA',
          total: 'Total'
        }
      },

      // Configuración
      config: {
        language: {
          title: 'Idioma',
          description: 'Seleccione el idioma de la interfaz'
        },
        user: {
          title: 'Información del Usuario',
          username: 'Nombre de Usuario',
          role: 'Rol',
          permissions: 'Permisos'
        },
        app: {
          title: 'Aplicación',
          version: 'Versión',
          lastUpdate: 'Última Actualización'
        },
        actions: {
          title: 'Acciones Rápidas'
        }
      }
    }
  },

  en: {
    name: 'English',
    flag: '🇬🇧',
    translations: {
      // General system
      system: {
        title: 'Management System',
        loading: 'Loading...',
        welcome: 'Welcome',
        logout: 'Logout',
        back: 'Back',
        backToMenu: 'Back to Menu',
        mainMenu: 'Main Menu',
        selectOption: 'Select an option',
        clickToAccess: 'Click to access',
        viewNotFound: 'View not found',
        cancel: 'Cancel',
        save: 'Save',
        systemStatus: 'System Status',
        activeModules: 'Active Modules',
        inDevelopment: 'In Development',
        accessLevel: 'Access Level',
        comingSoon: 'Coming Soon'
      },

      // Main menu
      menu: {
        budgets: {
          title: 'Budgets',
          description: 'Create and manage budgets'
        },
        clients: {
          title: 'Client List',
          description: 'Manage client database'
        },
        invoices: {
          title: 'Invoices',
          description: 'Create and manage invoices'
        },
        config: {
          title: 'Settings',
          description: 'Account and company settings'
        }
      },

      // Budgets
      budgets: {
        title: 'Budgets',
        new: 'New Budget',
        list: 'Budget List',
        edit: 'Edit Budget',
        delete: 'Delete Budget',
        duplicate: 'Duplicate',
        preview: 'Preview',
        generate: 'Generate',
        save: 'Save',
        cancel: 'Cancel',
        configuration: 'Configuration',
        
        // Form fields
        fields: {
          title: 'Title',
          logo: 'Company logo',
          logoStatus: 'Logo status',
          logoLoaded: 'Loaded',
          noLogo: 'No logo',
          iva: 'VAT (%)',
          works: 'Works',
          addWork: 'Add work',
          concept: 'Concept',
          quantity: 'Quantity',
          price: 'Price',
          remove: 'Remove'
        },
        
        // Company and client
        company: {
          title: 'Company',
          configure: 'Configure Company',
          name: 'Company Name',
          nif: 'VAT/Tax ID',
          address: 'Address',
          phone: 'Phone',
          email: 'Email',
          website: 'Website',
          logo: 'Logo',
          previewTitle: 'Company',
          placeholders: {
            name: 'Ex: My Company Ltd.',
            nif: 'Ex: B12345678',
            address: 'Ex: Main Street 123, 28001 Madrid',
            phone: 'Ex: +34 123 456 789'
          }
        },
        
        client: {
          title: 'Client',
          configure: 'Configure Client',
          name: 'Client Name',
          nif: 'Tax ID',
          address: 'Address',
          phone: 'Phone',
          email: 'Email',
          previewTitle: 'Client',
          placeholders: {
            name: 'Ex: Client S.A.',
            nif: 'Ex: A87654321',
            address: 'Ex: Example Avenue 456, 08001 Barcelona',
            phone: 'Ex: +34 987 654 321'
          }
        },
        
        // Work table
        table: {
          concept: 'Concept',
          quantity: 'Quantity',
          quantityShort: 'Qty.',
          price: 'Price',
          priceUnit: 'Price (€)',
          total: 'Total',
          subtotal: 'Subtotal',
          totalAmount: 'Total'
        },
        
        // Actions
        actions: {
          downloadPDF: 'Download PDF',
          sendEmail: 'Send Email',
          save: 'Save',
          cancel: 'Cancel',
          configure: 'Configure'
        },
        
        // Email
        email: {
          title: 'Send Budget by Email',
          to: 'Recipient',
          subject: 'Subject',
          message: 'Message',
          send: 'Send',
          sending: 'Sending...',
          preview: 'PDF preview to be sent',
          success: '✅ Email sent successfully',
          error: '❌ Error sending email',
          placeholders: {
            to: 'client@example.com',
            subject: 'Budget - ',
            message: 'Please find the requested budget attached...'
          }
        },
        
        // States and messages
        messages: {
          logoLoaded: 'Loaded',
          noLogo: 'No logo',
          chars: 'characters',
          emailInDevelopment: 'Email function in development - Requires server configuration',
          emailTip: 'Tip: You can use "Download PDF" to get the file and send it manually'
        },
        
        items: {
          title: 'Products/Services',
          add: 'Add Item',
          description: 'Description',
          quantity: 'Quantity',
          unitPrice: 'Unit Price',
          total: 'Total'
        },
        summary: {
          subtotal: 'Subtotal',
          tax: 'VAT',
          total: 'Total'
        }
      },

      // Configuration
      config: {
        language: {
          title: 'Language',
          description: 'Select interface language'
        },
        user: {
          title: 'User Information',
          username: 'Username',
          role: 'Role',
          permissions: 'Permissions'
        },
        app: {
          title: 'Application',
          version: 'Version',
          lastUpdate: 'Last Update'
        },
        actions: {
          title: 'Quick Actions'
        }
      }
    }
  },

  ca: {
    name: 'Català',
    flag: '🏴󠁥󠁳󠁣󠁴󠁿',
    translations: {
      // Sistema general
      system: {
        title: 'Sistema de Gestió',
        loading: 'Carregant...',
        welcome: 'Benvingut',
        logout: 'Tancar Sessió',
        back: 'Tornar',
        backToMenu: 'Tornar al Menú',
        mainMenu: 'Menú Principal',
        selectOption: 'Seleccioneu una opció',
        clickToAccess: 'Feu clic per accedir',
        viewNotFound: 'Vista no trobada',
        cancel: 'Cancel·lar',
        save: 'Guardar',
        systemStatus: 'Estat del Sistema',
        activeModules: 'Mòduls Actius',
        inDevelopment: 'En Desenvolupament',
        accessLevel: 'Nivell d\'Accés',
        comingSoon: 'Pròximament'
      },

      // Menú principal
      menu: {
        budgets: {
          title: 'Pressupostos',
          description: 'Crear i gestionar pressupostos'
        },
        clients: {
          title: 'Llista de Clients',
          description: 'Gestionar base de dades de clients'
        },
        invoices: {
          title: 'Factures',
          description: 'Crear i gestionar factures'
        },
        config: {
          title: 'Configuració',
          description: 'Configuració de compte i empresa'
        }
      },

      // Pressupostos
      budgets: {
        title: 'Pressupostos',
        new: 'Nou Pressupost',
        list: 'Llista de Pressupostos',
        edit: 'Editar Pressupost',
        delete: 'Eliminar Pressupost',
        duplicate: 'Duplicar',
        preview: 'Vista Prèvia',
        generate: 'Generar',
        save: 'Guardar',
        cancel: 'Cancel·lar',
        configuration: 'Configuració',
        
        // Camps del formulari
        fields: {
          title: 'Títol',
          logo: 'Logo de l\'empresa',
          logoStatus: 'Estat del logo',
          logoLoaded: 'Carregat',
          noLogo: 'Sense logo',
          iva: 'IVA (%)',
          works: 'Treballs',
          addWork: 'Afegir treball',
          concept: 'Concepte',
          quantity: 'Quantitat',
          price: 'Preu',
          remove: 'Eliminar'
        },
        
        // Empresa i client
        company: {
          title: 'Empresa',
          configure: 'Configurar Empresa',
          name: 'Nom de l\'Empresa',
          nif: 'NIF/CIF',
          address: 'Adreça',
          phone: 'Telèfon',
          email: 'Email',
          website: 'Lloc Web',
          logo: 'Logo',
          previewTitle: 'Empresa',
          placeholders: {
            name: 'Ex: La Meva Empresa S.L.',
            nif: 'Ex: B12345678',
            address: 'Ex: Carrer Principal 123, 28001 Madrid',
            phone: 'Ex: +34 123 456 789'
          }
        },
        
        client: {
          title: 'Client',
          configure: 'Configurar Client',
          name: 'Nom del Client',
          nif: 'NIF/CIF',
          address: 'Adreça',
          phone: 'Telèfon',
          email: 'Email',
          previewTitle: 'Client',
          placeholders: {
            name: 'Ex: Client S.A.',
            nif: 'Ex: A87654321',
            address: 'Ex: Avinguda Exemple 456, 08001 Barcelona',
            phone: 'Ex: +34 987 654 321'
          }
        },
        
        // Taula de treballs
        table: {
          concept: 'Concepte',
          quantity: 'Quantitat',
          quantityShort: 'Qtat.',
          price: 'Preu',
          priceUnit: 'Preu (€)',
          total: 'Total',
          subtotal: 'Subtotal',
          totalAmount: 'Total'
        },
        
        // Accions
        actions: {
          downloadPDF: 'Descarregar PDF',
          sendEmail: 'Enviar Email',
          save: 'Guardar',
          cancel: 'Cancel·lar',
          configure: 'Configurar'
        },
        
        // Email
        email: {
          title: 'Enviar Pressupost per Email',
          to: 'Destinatari',
          subject: 'Assumpte',
          message: 'Missatge',
          send: 'Enviar',
          sending: 'Enviant...',
          preview: 'Vista prèvia del PDF que s\'enviarà',
          success: '✅ Email enviat correctament',
          error: '❌ Error enviant email',
          placeholders: {
            to: 'client@exemple.com',
            subject: 'Pressupost - ',
            message: 'Adjunt trobareu el pressupost sol·licitat...'
          }
        },
        
        // Estats i missatges
        messages: {
          logoLoaded: 'Carregat',
          noLogo: 'Sense logo',
          chars: 'caràcters',
          emailInDevelopment: 'Funció d\'email en desenvolupament - Requereix configuració de servidor',
          emailTip: 'Tip: Podeu usar "Descarregar PDF" per obtenir l\'arxiu i enviar-lo manualment'
        },
        
        items: {
          title: 'Productes/Serveis',
          add: 'Afegir Item',
          description: 'Descripció',
          quantity: 'Quantitat',
          unitPrice: 'Preu Unitari',
          total: 'Total'
        },
        summary: {
          subtotal: 'Subtotal',
          tax: 'IVA',
          total: 'Total'
        }
      },

      // Configuració
      config: {
        language: {
          title: 'Idioma',
          description: 'Seleccioneu l\'idioma de la interfície'
        },
        user: {
          title: 'Informació de l\'Usuari',
          username: 'Nom d\'Usuari',
          role: 'Rol',
          permissions: 'Permisos'
        },
        app: {
          title: 'Aplicació',
          version: 'Versió',
          lastUpdate: 'Última Actualització'
        },
        actions: {
          title: 'Accions Ràpides'
        }
      }
    }
  }
};

export const defaultLanguage = 'es';
export const availableLanguages = Object.keys(languages);