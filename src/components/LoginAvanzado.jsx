// OPCIÓN 2: Sistema con múltiples usuarios y roles

import { useState, useEffect } from 'react';
import { useTranslation } from '../i18n/useTranslation.jsx';

// Base de datos simple en localStorage (en producción usarías una BD real)
const USERS_DB = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'administrador',
    name: 'Administrador del Sistema'
  },
  {
    id: 2,
    username: 'comercial',
    password: 'comercial123', 
    role: 'comercial',
    name: 'Departamento Comercial'
  },
  {
    id: 3,
    username: 'tecnico',
    password: 'tecnico123',
    role: 'tecnico', 
    name: 'Departamento Técnico'
  }
];

export default function LoginAvanzado({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Hook de traducción
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      // Buscar usuario en la "base de datos"
      const user = USERS_DB.find(
        u => u.username === username && u.password === password
      );

      if (user) {
        // Crear sesión
        const session = {
          user: {
            id: user.id,
            username: user.username,
            name: user.name,
            role: user.role
          },
          loginTime: Date.now(),
          expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 horas
        };

        localStorage.setItem('userSession', JSON.stringify(session));
        onLogin(session.user);
      } else {
        setError(t('login.invalidCredentials'));
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">🏗️ {t('login.title')}</h1>
          <p className="text-gray-600 mt-2">{t('login.subtitle')}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              {t('login.username')}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
              placeholder={t('login.username')}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              {t('login.password')}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
              placeholder={t('login.password')}
              required
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              ❌ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg text-white font-bold ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? `${t('system.loading')}...` : t('login.loginButton')}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">{t('login.demoUsers')}:</h3>
          <div className="text-xs text-gray-600 space-y-1">
            <div><strong>admin</strong> / admin123 ({t('login.roles.admin')})</div>
            <div><strong>comercial</strong> / comercial123 ({t('login.roles.comercial')})</div>
            <div><strong>tecnico</strong> / tecnico123 ({t('login.roles.tecnico')})</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hook para verificar permisos por rol
export const usePermissions = (user) => {
  const permissions = {
    administrador: {
      canCreateBudgets: true,
      canEditBudgets: true,
      canDeleteBudgets: true,
      canSendEmails: true,
      canManageUsers: true,
      canViewReports: true
    },
    comercial: {
      canCreateBudgets: true,
      canEditBudgets: true,
      canDeleteBudgets: false,
      canSendEmails: true,
      canManageUsers: false,
      canViewReports: true
    },
    tecnico: {
      canCreateBudgets: true,
      canEditBudgets: false,
      canDeleteBudgets: false,
      canSendEmails: false,
      canManageUsers: false,
      canViewReports: false
    }
  };

  return permissions[user?.role] || {};
};