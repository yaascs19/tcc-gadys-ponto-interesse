const API_BASE_URL = 'http://localhost:3001/api/auth';

class AuthService {
  // Login
  async login(email, senha) {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userType', data.user.tipoUsuario);
        localStorage.setItem('userName', data.user.nome);
      }

      return data;
    } catch (error) {
      return { success: false, error: 'Erro de conexão' };
    }
  }

  // Registrar usuário
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      return data;
    } catch (error) {
      return { success: false, error: 'Erro de conexão' };
    }
  }

  // Logout
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
  }

  // Obter perfil
  async getProfile() {
    try {
      const token = this.getToken();
      if (!token) return { success: false, error: 'Token não encontrado' };

      const response = await fetch(`${API_BASE_URL}/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      return await response.json();
    } catch (error) {
      return { success: false, error: 'Erro de conexão' };
    }
  }

  // Alterar senha
  async changePassword(senhaAtual, novaSenha) {
    try {
      const token = this.getToken();
      if (!token) return { success: false, error: 'Token não encontrado' };

      const response = await fetch(`${API_BASE_URL}/change-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ senhaAtual, novaSenha }),
      });

      return await response.json();
    } catch (error) {
      return { success: false, error: 'Erro de conexão' };
    }
  }

  // Utilitários
  getToken() {
    return localStorage.getItem('token');
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  isAdmin() {
    const user = this.getUser();
    return user && user.tipoUsuario === 'adm';
  }
}

export default new AuthService();