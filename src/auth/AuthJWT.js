// OPCIÓN 3: Backend con JWT y base de datos
// Añadir al server.js

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Simular una base de datos de usuarios (en producción usar MongoDB/PostgreSQL)
const users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@empresa.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'admin',
    company: 'Construcciones ABC'
  },
  {
    id: 2, 
    username: 'comercial',
    email: 'comercial@empresa.com', 
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'commercial',
    company: 'Construcciones ABC'
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'tu-secret-super-seguro-aqui';

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token de acceso requerido' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// Endpoint de login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Buscar usuario
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Crear token JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        username: user.username, 
        role: user.role,
        company: user.company
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        company: user.company
      }
    });

  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// Endpoint para verificar token
app.get('/api/auth/verify', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// Endpoint para logout (opcional - invalidar token)
app.post('/api/auth/logout', authenticateToken, (req, res) => {
  // En una implementación real, añadirías el token a una blacklist
  res.json({ success: true, message: 'Sesión cerrada' });
});

// Proteger el endpoint de envío de email
app.post('/api/send-budget', authenticateToken, async (req, res) => {
  // Solo continúa si el usuario está autenticado
  const userRole = req.user.role;
  
  // Verificar permisos por rol
  if (userRole === 'viewer') {
    return res.status(403).json({ 
      error: 'No tienes permisos para enviar emails' 
    });
  }

  // Resto del código de envío de email...
  // ... código existente
});

// Frontend - Hook de autenticación
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar token al cargar
    const token = localStorage.getItem('authToken');
    if (token) {
      verifyToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (token) => {
    try {
      const response = await fetch('/api/auth/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData.user);
      } else {
        localStorage.removeItem('authToken');
      }
    } catch (error) {
      console.error('Error verificando token:', error);
      localStorage.removeItem('authToken');
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();
      
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Error de conexión' };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  return { user, login, logout, loading };
};