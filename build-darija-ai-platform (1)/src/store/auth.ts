import { useState, useEffect, useCallback } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  joined: string;
}

const USERS_KEY = 'darija_users';
const SESSION_KEY = 'darija_session';

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch { return []; }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession(): User | null {
  try {
    const s = localStorage.getItem(SESSION_KEY);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

function setSession(user: User | null) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}

// Simple event system for auth state
type AuthListener = (user: User | null) => void;
const listeners: Set<AuthListener> = new Set();

function notifyListeners(user: User | null) {
  listeners.forEach(fn => fn(user));
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(getSession);

  useEffect(() => {
    const handler = (u: User | null) => setUser(u);
    listeners.add(handler);
    return () => { listeners.delete(handler); };
  }, []);

  const signUp = useCallback((email: string, password: string, name: string): { success: boolean; error?: string } => {
    const users = getUsers();
    if (users.find(u => u.email === email.toLowerCase())) {
      return { success: false, error: 'Email already exists' };
    }
    const newUser: User = {
      id: crypto.randomUUID(),
      email: email.toLowerCase(),
      name,
      joined: new Date().toISOString(),
    };
    // Store password hash (simple for demo)
    const allData = JSON.parse(localStorage.getItem('darija_passwords') || '{}');
    allData[newUser.id] = password;
    localStorage.setItem('darija_passwords', JSON.stringify(allData));
    
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    setUser(newUser);
    notifyListeners(newUser);
    return { success: true };
  }, []);

  const signIn = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const users = getUsers();
    const user = users.find(u => u.email === email.toLowerCase());
    if (!user) return { success: false, error: 'No account found with this email' };
    
    const allData = JSON.parse(localStorage.getItem('darija_passwords') || '{}');
    if (allData[user.id] !== password) {
      return { success: false, error: 'Invalid password' };
    }
    setSession(user);
    setUser(user);
    notifyListeners(user);
    return { success: true };
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    setUser(null);
    notifyListeners(null);
  }, []);

  const updateProfile = useCallback((updates: Partial<Pick<User, 'name' | 'email'>>) => {
    if (!user) return;
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return;
    const updated = { ...users[idx], ...updates };
    users[idx] = updated;
    saveUsers(users);
    setSession(updated);
    setUser(updated);
    notifyListeners(updated);
  }, [user]);

  const changePassword = useCallback((oldPass: string, newPass: string): { success: boolean; error?: string } => {
    if (!user) return { success: false, error: 'Not logged in' };
    const allData = JSON.parse(localStorage.getItem('darija_passwords') || '{}');
    if (allData[user.id] !== oldPass) return { success: false, error: 'Current password is incorrect' };
    allData[user.id] = newPass;
    localStorage.setItem('darija_passwords', JSON.stringify(allData));
    return { success: true };
  }, [user]);

  return { user, signUp, signIn, signOut, updateProfile, changePassword };
}
