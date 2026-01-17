
/**
 * SIMULATED AUTH DATABASE
 * In a production environment, these would be API calls to a secure backend.
 * For this demo, we use localStorage to persist user data.
 */

export interface User {
  id: string;
  email: string;
  name: string;
}

const STORAGE_KEY = 'cvgenius_users';
const SESSION_KEY = 'cvgenius_current_user';

export const authProvider = {
  // Get all registered users from mock DB
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  // Check if a user exists and password matches (passwords not stored in cleartext ideally)
  login: async (email: string, password: string): Promise<User | null> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = authProvider.getUsers();
    const user = users.find(u => u.email === email);
    
    // In this mock, any password "password123" or similar works for the user found
    // Or we just assume the first login works for this demo scope
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  signup: async (name: string, email: string, password: string): Promise<User | null> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = authProvider.getUsers();
    if (users.find(u => u.email === email)) {
      throw new Error("User already exists");
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify([...users, newUser]));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return newUser;
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }
};
