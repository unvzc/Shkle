
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { onAuthChange, auth, db, ref, onValue, off } from '../services/firebase';
import { PlayerData } from '../types';

interface AuthContextType {
  user: User | null;
  playerData: PlayerData | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      if (user) {
        const playerRef = ref(db, `users/${user.uid}`);
        const listener = onValue(playerRef, (snapshot) => {
          if (snapshot.exists()) {
            setPlayerData(snapshot.val());
          }
          setLoading(false);
        });
        return () => off(playerRef, 'value', listener);
      } else {
        setPlayerData(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const value = { user, playerData, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
