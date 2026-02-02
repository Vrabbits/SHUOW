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
    Cart,
    getOrCreateCart,
    addLineItem,
    updateLineItem,
    removeLineItem,
    getCartItemCount,
    getStoredCartId,
    clearStoredCartId,
} from '@/lib/cart';

// ============================================
// Context 類型
// ============================================

interface CartContextType {
    cart: Cart | null;
    isLoading: boolean;
    isOpen: boolean;
    itemCount: number;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
    addItem: (variantId: string, quantity?: number) => Promise<void>;
    updateItemQuantity: (lineItemId: string, quantity: number) => Promise<void>;
    removeItem: (lineItemId: string) => Promise<void>;
    refreshCart: () => Promise<void>;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ============================================
// Provider
// ============================================

interface CartProviderProps {
    children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
    const [cart, setCart] = useState<Cart | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);

    // 初始化購物車
    useEffect(() => {
        const initCart = async () => {
            const storedCartId = getStoredCartId();
            if (storedCartId) {
                try {
                    const existingCart = await getOrCreateCart();
                    setCart(existingCart);
                } catch (error) {
                    console.error('Failed to load cart:', error);
                }
            }
            setIsLoading(false);
        };

        initCart();
    }, []);

    const itemCount = getCartItemCount(cart);

    const openCart = useCallback(() => setIsOpen(true), []);
    const closeCart = useCallback(() => setIsOpen(false), []);
    const toggleCart = useCallback(() => setIsOpen(prev => !prev), []);

    const refreshCart = useCallback(async () => {
        try {
            const updatedCart = await getOrCreateCart();
            setCart(updatedCart);
        } catch (error) {
            console.error('Failed to refresh cart:', error);
        }
    }, []);

    const addItem = useCallback(async (variantId: string, quantity: number = 1) => {
        setIsLoading(true);
        try {
            const currentCart = cart || await getOrCreateCart();
            const updatedCart = await addLineItem(currentCart.id, variantId, quantity);
            setCart(updatedCart);
            setIsOpen(true); // 加入商品後打開購物車
        } catch (error) {
            console.error('Failed to add item:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [cart]);

    const updateItemQuantity = useCallback(async (lineItemId: string, quantity: number) => {
        if (!cart) return;

        setIsLoading(true);
        try {
            if (quantity <= 0) {
                const updatedCart = await removeLineItem(cart.id, lineItemId);
                setCart(updatedCart);
            } else {
                const updatedCart = await updateLineItem(cart.id, lineItemId, quantity);
                setCart(updatedCart);
            }
        } catch (error) {
            console.error('Failed to update item:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [cart]);

    const removeItem = useCallback(async (lineItemId: string) => {
        if (!cart) return;

        setIsLoading(true);
        try {
            const updatedCart = await removeLineItem(cart.id, lineItemId);
            setCart(updatedCart);
        } catch (error) {
            console.error('Failed to remove item:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [cart]);

    const clearCart = useCallback(() => {
        setCart(null);
        clearStoredCartId();
    }, []);

    return (
        <CartContext.Provider
            value={{
                cart,
                isLoading,
                isOpen,
                itemCount,
                openCart,
                closeCart,
                toggleCart,
                addItem,
                updateItemQuantity,
                removeItem,
                refreshCart,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// ============================================
// Hook
// ============================================

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
