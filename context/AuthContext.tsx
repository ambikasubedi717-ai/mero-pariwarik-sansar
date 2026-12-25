import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut as fbSignOut,
  User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, addDoc, collection, deleteDoc, query, getDocs, serverTimestamp, orderBy } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  phone: string;
};

type AuthContextValue = {
  user: User | null;
  authReady: boolean;
  initError: string;
  profileName: string;
  members: FamilyMember[];
  loadingMembers: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  addMember: (name: string, relation: string, phone: string) => Promise<void>;
  removeMember: (id: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [initError, setInitError] = useState('');

  const loadProfile = async (u: User | null) => {
    if (!u) {
      setProfileName('');
      return;
    }
    if (u.displayName) {
      setProfileName(u.displayName);
      return;
    }
    const snap = await getDoc(doc(db, 'profiles', u.uid));
    if (snap.exists()) {
      setProfileName((snap.data().full_name as string) || '');
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(
      auth,
      (u) => {
        setUser(u);
        setAuthReady(true);
        setInitError('');
        (async () => {
          await loadProfile(u);
        })();
        if (!u) {
          setMembers([]);
        }
      },
      (err) => {
        setAuthReady(true);
        setInitError('Firebase जडानमा समस्या छ। कन्फिगरेसन जाँच्नुहोस्।');
      }
    );
    return unsub;
  }, []);

  const loadMembers = async (u: User) => {
    setLoadingMembers(true);
    try {
      const q = query(
        collection(db, 'families', u.uid, 'members'),
        orderBy('created_at', 'asc')
      );
      const snap = await getDocs(q);
      setMembers(
        snap.docs.map((d) => ({
          id: d.id,
          name: d.data().name as string,
          relation: d.data().relation as string,
          phone: (d.data().phone as string) || '',
        }))
      );
    } catch {
      setMembers([]);
    } finally {
      setLoadingMembers(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    loadMembers(user);
  }, [user]);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
  };

  const register = async (fullName: string, email: string, phone: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.trim().toLowerCase(),
      password
    );
    await updateProfile(cred.user, { displayName: fullName.trim() });
    await setDoc(doc(db, 'profiles', cred.user.uid), {
      full_name: fullName.trim(),
      phone: phone.trim() || null,
      created_at: serverTimestamp(),
    });
    setProfileName(fullName.trim());
  };

  const logout = async () => {
    await fbSignOut(auth);
    setProfileName('');
    setMembers([]);
  };

  const addMember = async (name: string, relation: string, phone: string) => {
    if (!user) return;
    await addDoc(collection(db, 'families', user.uid, 'members'), {
      name: name.trim(),
      relation: relation.trim(),
      phone: phone.trim(),
      created_at: serverTimestamp(),
    });
    await loadMembers(user);
  };

  const removeMember = async (id: string) => {
    if (!user) return;
    await deleteDoc(doc(db, 'families', user.uid, 'members', id));
    await loadMembers(user);
  };

  const value = useMemo(
    () => ({
      user,
      authReady,
      initError,
      profileName,
      members,
      loadingMembers,
      login,
      register,
      logout,
      addMember,
      removeMember,
    }),
    [user, authReady, initError, profileName, members, loadingMembers]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
