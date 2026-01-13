import { useState, useEffect } from "react";
import "./App.css";
import LoginAvanzado, { usePermissions } from "./components/LoginAvanzado";
import { useTranslation } from "./i18n/useTranslation.jsx";
import MenuPrincipal from "./components/MenuPrincipal.jsx";
import PresupuestosView from "./views/PresupuestosView.jsx";
import ConfigView from "./views/ConfigView.jsx";
import ClientesView from "./views/ClientesView.jsx";
import { PresupuestoProvider } from "./context/PresupuestoContext.jsx";
import { EmpresaConfigProvider } from "./context/EmpresaConfigContext.jsx";

export default function App() {
  // Estado de autenticación
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Estado del menú principal
  const [currentView, setCurrentView] = useState('menu'); // 'menu' | 'presupuestos' | 'clientes' | 'facturas' | 'config'

  // Hook de traducción
  const { t } = useTranslation();

  // Verificar si ya está autenticado al cargar
  useEffect(() => {
    const sessionData = localStorage.getItem('userSession');
    
    if (sessionData) {
      try {
        const session = JSON.parse(sessionData);
        
        // Verificar que la sesión no haya expirado
        if (Date.now() < session.expiresAt) {
          setIsAuthenticated(true);
          setCurrentUser(session.user);
          setCurrentView('menu'); // Asegurar que empezamos en el menú
        } else {
          // Sesión expirada
          localStorage.removeItem('userSession');
        }
      } catch (error) {
        // Sesión corrupta
        localStorage.removeItem('userSession');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    setCurrentView('menu'); // Asegurar que volvemos al menú principal
  };

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentView('menu'); // Resetear vista al menú
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleBackToMenu = () => {
    setCurrentView('menu');
  };

  // Mostrar loading inicial
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('system.loading')}</p>
        </div>
      </div>
    );
  }

  // Mostrar login si no está autenticado
  if (!isAuthenticated) {
    return <LoginAvanzado onLogin={handleLogin} />;
  }

  // Mostrar componente según la vista actual (envuelto en Providers)
  return (
    <EmpresaConfigProvider>
      <PresupuestoProvider>
        {(() => {
          switch (currentView) {
            case 'presupuestos':
              return (
                <PresupuestosView 
                  currentUser={currentUser}
                  onBackToMenu={handleBackToMenu}
                  onLogout={handleLogout}
                />
              );
          
            case 'clientes':
              return (
                <ClientesView 
                  currentUser={currentUser}
                  onBackToMenu={handleBackToMenu}
                  onLogout={handleLogout}
                />
              );
          
            case 'config':
              return (
                <ConfigView 
                  currentUser={currentUser}
                  onBackToMenu={handleBackToMenu}
                  onLogout={handleLogout}
                />
              );
          
            case 'menu':
            default:
              return (
                <MenuPrincipal 
                  currentUser={currentUser}
                  onNavigate={handleNavigate}
                  onLogout={handleLogout}
                />
              );
          }
        })()}
      </PresupuestoProvider>
    </EmpresaConfigProvider>
  );
}
