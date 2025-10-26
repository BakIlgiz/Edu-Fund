export interface User {
  id: string;
  email: string;
  password: string;
  role: 'student' | 'donator';
  createdAt: Date;
}

let users: User[] = [];
let currentUser: User | null = null;

const demoUser: User = {
  id: 'demo',
  email: 'demo@edufund.com',
  password: 'password123',
  role: 'student',
  createdAt: new Date()
};

users.push(demoUser);

export const auth = {
  signUp: (email: string, password: string, role: 'student' | 'donator'): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
          reject(new Error('User with this email already exists'));
          return;
        }

        if (password.length < 8) {
          reject(new Error('Password must be at least 8 characters'));
          return;
        }

        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          password,
          role,
          createdAt: new Date()
        };

        users.push(newUser);
        currentUser = newUser;
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('currentUser', JSON.stringify(newUser));
          localStorage.setItem('edufund_users', JSON.stringify(users));
        }
        
        resolve(newUser);
      }, 1000);
    });
  },

  signIn: (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (typeof window !== 'undefined') {
          const storedUsers = localStorage.getItem('edufund_users');
          if (storedUsers) {
            users = JSON.parse(storedUsers);
          }
        }

        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          currentUser = user;
          if (typeof window !== 'undefined') {
            localStorage.setItem('currentUser', JSON.stringify(user));
          }
          resolve(user);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  },

  signOut: (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        currentUser = null;
        if (typeof window !== 'undefined') {
          localStorage.removeItem('currentUser');
        }
        resolve();
      }, 500);
    });
  },

  getCurrentUser: (): User | null => {
    if (!currentUser && typeof window !== 'undefined') {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        currentUser = JSON.parse(stored);
      }
    }
    return currentUser;
  },

  isAuthenticated: (): boolean => {
    return !!auth.getCurrentUser();
  }
};