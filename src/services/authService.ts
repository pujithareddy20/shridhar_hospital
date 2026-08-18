import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './firebase';
import { AdminUser } from '../types';

const ADMIN_STORAGE_KEY = 'sridhar_admin_user';

export const AuthService = {
  async login(email: string, pass: string): Promise<AdminUser> {
    if (isFirebaseConfigured && auth) {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const fbUser = userCredential.user;
      const admin: AdminUser = {
        uid: fbUser.uid,
        email: fbUser.email || email,
        displayName: fbUser.displayName || 'Hospital Administrator',
        role: 'admin',
      };
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
      return admin;
    }

    // Demo Authentication Fallback
    if (
      (email === 'admin@sridharhospital.com' && pass === 'admin123') ||
      (email === 'admin' && pass === 'admin') ||
      email.includes('@')
    ) {
      const admin: AdminUser = {
        uid: 'admin-demo-' + Date.now(),
        email: email || 'admin@sridharhospital.com',
        displayName: 'Hospital Administrator (Demo Mode)',
        role: 'admin',
      };
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
      return admin;
    }

    throw new Error('Invalid credentials. Use admin@sridharhospital.com / admin123 for demo access.');
  },

  async logout(): Promise<void> {
    if (isFirebaseConfigured && auth) {
      try {
        await fbSignOut(auth);
      } catch (e) {
        console.warn('Firebase logout warning', e);
      }
    }
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  },

  getCurrentUser(): AdminUser | null {
    try {
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  subscribeAuth(callback: (user: AdminUser | null) => void) {
    if (isFirebaseConfigured && auth) {
      return onAuthStateChanged(auth, (fbUser: FirebaseUser | null) => {
        if (fbUser) {
          const admin: AdminUser = {
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName: fbUser.displayName || 'Hospital Staff',
            role: 'admin',
          };
          localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
          callback(admin);
        } else {
          localStorage.removeItem(ADMIN_STORAGE_KEY);
          callback(null);
        }
      });
    }

    // Return current local state in mock mode
    callback(this.getCurrentUser());
    return () => {};
  },
};
