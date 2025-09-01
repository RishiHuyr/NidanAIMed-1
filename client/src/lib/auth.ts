import { User } from "@shared/schema";

class AuthService {
  private user: User | null = null;

  setUser(user: User | null) {
    this.user = user;
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }

  getUser(): User | null {
    if (this.user) {
      return this.user;
    }
    
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        this.user = JSON.parse(storedUser);
        return this.user;
      } catch {
        localStorage.removeItem('user');
      }
    }
    
    return null;
  }

  isAuthenticated(): boolean {
    return this.getUser() !== null;
  }

  logout() {
    this.setUser(null);
  }
}

export const authService = new AuthService();
