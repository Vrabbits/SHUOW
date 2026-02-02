'use client';

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    ReactNode,
} from 'react';
import {
    Customer,
    getCurrentCustomer,
    loginCustomer,
    logoutCustomer,
    registerCustomer,
    isAuthenticated as checkAuth,
} from '@/lib/auth';

// ============================================
// Context 類型
// ============================================

interface AuthContextType {
    user: Customer | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================
// Provider
// ============================================

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<Customer | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // 初始化：檢查是否已登入
    useEffect(() => {
        const initAuth = async () => {
            if (checkAuth()) {
                try {
                    const customer = await getCurrentCustomer();
                    setUser(customer);
                } catch {
                    setUser(null);
                }
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    // 登入
    const login = useCallback(async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const customer = await loginCustomer(email, password);
            setUser(customer);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // 登出
    const logout = useCallback(async () => {
        setIsLoading(true);
        try {
            await logoutCustomer();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // 註冊
    const register = useCallback(async (
        email: string,
        password: string,
        firstName?: string,
        lastName?: string
    ) => {
        setIsLoading(true);
        try {
            const customer = await registerCustomer(email, password, firstName, lastName);
            setUser(customer);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // 刷新使用者資料
    const refreshUser = useCallback(async () => {
        if (checkAuth()) {
            const customer = await getCurrentCustomer();
            setUser(customer);
        }
    }, []);

    const value: AuthContextType = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================
// Hook
// ============================================

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
