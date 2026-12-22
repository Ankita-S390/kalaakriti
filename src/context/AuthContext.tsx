import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole, ArtisanProfile } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { authService, SignUpArtisanParams } from '../services/authService';
import { mockArtisans } from '../data/mockData';

interface AuthContextType {
  user: UserProfile | null;
  artisanProfile: ArtisanProfile | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  loginAsBuyer: (email: string, password?: string, name?: string) => Promise<boolean>;
  loginAsArtisan: (email: string, password?: string, artisanId?: string) => Promise<boolean>;
  loginAsAdmin: (passcode: string) => Promise<boolean>;
  registerBuyer: (name: string, email: string, phone: string, password?: string) => Promise<boolean>;
  registerArtisan: (data: SignUpArtisanParams) => Promise<boolean>;
  logout: () => void;
  switchDemoRole: (role: UserRole) => void;
  updateArtisanProfile: (updates: Partial<ArtisanProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_BUYER: UserProfile = {
  id: 'buyer-1',
  email: 'ananya.sharma@example.com',
  fullName: 'Ananya Sharma',
  role: 'buyer',
  phone: '+91 98765 43210',
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  createdAt: '2024-01-10T00:00:00Z'
};

const DEMO_ARTISAN_USER: UserProfile = {
  id: '11111111-1111-1111-1111-111111111101',
  email: 'gowda.crafts@kalaakriti.demo',
  fullName: 'Gowda Traditional Lacquer Craft',
  role: 'artisan',
  phone: '+91 98450 12345',
  avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200',
  createdAt: '2024-01-10T00:00:00Z'
};

const DEMO_ADMIN: UserProfile = {
  id: 'admin-1',
  email: 'curator@kalaakriti.org',
  fullName: 'Kalaakriti Heritage Curator',
  role: 'admin',
  createdAt: '2023-12-01T00:00:00Z'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('kalaakriti_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  const [artisanProfile, setArtisanProfile] = useState<ArtisanProfile | null>(() => {
    const saved = localStorage.getItem('kalaakriti_artisan_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return mockArtisans[0];
  });

  // Listen to Supabase Auth state changes
  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) return;

    // Check existing session
    authService.getCurrentProfile().then(async (profile) => {
      if (profile) {
        setUser(profile);
        if (profile.role === 'artisan') {
          const art = await authService.getArtisanProfileByUserId(profile.id);
          if (art) setArtisanProfile(art);
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const profile = await authService.getCurrentProfile();
        if (profile) {
          setUser(profile);
          if (profile.role === 'artisan') {
            const art = await authService.getArtisanProfileByUserId(profile.id);
            if (art) setArtisanProfile(art);
          }
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setArtisanProfile(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('kalaakriti_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kalaakriti_user');
    }
  }, [user]);

  useEffect(() => {
    if (artisanProfile) {
      localStorage.setItem('kalaakriti_artisan_profile', JSON.stringify(artisanProfile));
    } else {
      localStorage.removeItem('kalaakriti_artisan_profile');
    }
  }, [artisanProfile]);

  const loginAsBuyer = async (email: string, password = 'password123', name?: string): Promise<boolean> => {
    try {
      if (supabase && isSupabaseConfigured) {
        const res = await authService.signIn(email, password);
        if (res?.user) {
          const profile = await authService.getCurrentProfile();
          if (profile) {
            setUser(profile);
            return true;
          }
        }
      }
    } catch (err: any) {
      console.warn('Supabase signIn failed, falling back to local session:', err?.message || err);
    }

    // Local / offline fallback
    const buyer: UserProfile = {
      id: 'buyer-' + Math.random().toString(36).substring(2, 9),
      email,
      fullName: name || email.split('@')[0],
      role: 'buyer',
      createdAt: new Date().toISOString()
    };
    setUser(buyer);
    return true;
  };

  const loginAsArtisan = async (email: string, password = 'password123', artisanId?: string): Promise<boolean> => {
    try {
      if (supabase && isSupabaseConfigured) {
        const res = await authService.signIn(email, password);
        if (res?.user) {
          const profile = await authService.getCurrentProfile();
          if (profile) {
            setUser(profile);
            const art = await authService.getArtisanProfileByUserId(profile.id);
            if (art) {
              setArtisanProfile(art);
              return true;
            }
          }
        }
      }
    } catch (err: any) {
      console.warn('Supabase artisan signIn failed, using studio session:', err?.message || err);
    }

    // Match by artisan ID or email from seed data
    const matchingArtisan = mockArtisans.find(a => a.id === artisanId || a.contactEmail === email) || mockArtisans[0];
    const artisanUser: UserProfile = {
      id: matchingArtisan.profileId || ('artisan-' + matchingArtisan.id),
      email: matchingArtisan.contactEmail || email,
      fullName: matchingArtisan.businessName,
      role: 'artisan',
      createdAt: new Date().toISOString()
    };
    setUser(artisanUser);
    setArtisanProfile(matchingArtisan);
    return true;
  };

  const loginAsAdmin = async (passcode: string): Promise<boolean> => {
    if (passcode === 'admin123' || passcode === 'kalaakriti2025') {
      setUser(DEMO_ADMIN);
      return true;
    }
    return false;
  };

  const registerBuyer = async (name: string, email: string, phone: string, password = 'password123'): Promise<boolean> => {
    try {
      if (supabase && isSupabaseConfigured) {
        const result = await authService.signUpBuyer({
          email,
          password,
          fullName: name,
          phone
        });
        if (result?.user) {
          const profile: UserProfile = {
            id: result.user.id,
            email,
            fullName: name,
            phone,
            role: 'buyer',
            createdAt: new Date().toISOString()
          };
          setUser(profile);
          return true;
        }
      }
    } catch (err: any) {
      console.warn('Supabase registerBuyer error, falling back to local session:', err?.message || err);
    }

    const newBuyer: UserProfile = {
      id: 'buyer-' + Math.random().toString(36).substring(2, 9),
      email,
      fullName: name,
      phone,
      role: 'buyer',
      createdAt: new Date().toISOString()
    };
    setUser(newBuyer);
    return true;
  };

  const registerArtisan = async (data: SignUpArtisanParams): Promise<boolean> => {
    try {
      if (supabase && isSupabaseConfigured) {
        const result = await authService.signUpArtisan(data);
        if (result?.user && result?.artisanProfile) {
          const artisanUser: UserProfile = {
            id: result.user.id,
            email: data.email,
            fullName: data.fullName,
            phone: data.phone,
            role: 'artisan',
            createdAt: new Date().toISOString()
          };
          setUser(artisanUser);
          setArtisanProfile(result.artisanProfile);
          return true;
        }
      }
    } catch (err: any) {
      console.warn('Supabase registerArtisan error, falling back to studio session:', err?.message || err);
    }

    const newArtisanId = '11111111-1111-1111-1111-' + Date.now().toString().slice(-12).padStart(12, '0');
    const newArtisan: ArtisanProfile = {
      id: newArtisanId,
      businessName: data.businessName,
      craftSpeciality: data.craftSpeciality,
      region: data.region,
      districtVillage: data.districtVillage,
      tagline: `Traditional artisan preserving ${data.craftSpeciality}`,
      bioStory: data.bioStory,
      learningJourney: "Preserving generational indigenous craft wisdom.",
      heritageCommunity: `${data.region} craft community`,
      workshopDetails: `Artisan studio located in ${data.districtVillage}`,
      avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400",
      coverImageUrl: "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200",
      processImages: [],
      acceptsCustomOrders: true,
      isVerified: false,
      isFeatured: false,
      joinedYear: new Date().getFullYear(),
      contactEmail: data.email,
      contactPhone: data.phone
    };

    const artisanUser: UserProfile = {
      id: 'user-' + newArtisanId,
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      role: 'artisan',
      createdAt: new Date().toISOString()
    };

    setUser(artisanUser);
    setArtisanProfile(newArtisan);
    return true;
  };

  const logout = async () => {
    try {
      if (supabase && isSupabaseConfigured) {
        await authService.signOut();
      }
    } catch (err) {
      console.warn('Sign out error:', err);
    }
    setUser(null);
    setArtisanProfile(null);
    localStorage.removeItem('kalaakriti_user');
    localStorage.removeItem('kalaakriti_artisan_profile');
  };

  const switchDemoRole = (targetRole: UserRole) => {
    if (targetRole === 'buyer') {
      setUser(DEMO_BUYER);
    } else if (targetRole === 'artisan') {
      setUser(DEMO_ARTISAN_USER);
      setArtisanProfile(mockArtisans[0]);
    } else if (targetRole === 'admin') {
      setUser(DEMO_ADMIN);
    }
  };

  const updateArtisanProfile = async (updates: Partial<ArtisanProfile>) => {
    setArtisanProfile(prev => prev ? { ...prev, ...updates } : null);
    if (artisanProfile?.id) {
      try {
        await authService.updateArtisanProfile(artisanProfile.id, updates);
      } catch (err) {
        console.warn('Could not update artisan profile in Supabase:', err);
      }
    }
    if (updates.avatarUrl && user) {
      setUser(prev => prev ? { ...prev, avatarUrl: updates.avatarUrl } : null);
      try {
        await authService.updateProfile(user.id, { avatarUrl: updates.avatarUrl });
      } catch (err) {
        console.warn('Could not update profile avatar in Supabase:', err);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        artisanProfile,
        role: user?.role || null,
        isAuthenticated: !!user,
        loginAsBuyer,
        loginAsArtisan,
        loginAsAdmin,
        registerBuyer,
        registerArtisan,
        logout,
        switchDemoRole,
        updateArtisanProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};