/**
 * 購物車服務層
 * 處理 Medusa V2 Cart API
 */

const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:9000';
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || '';

// ============================================
// 類型定義
// ============================================

export interface CartItem {
    id: string;
    title: string;
    subtitle: string | null;
    thumbnail: string | null;
    quantity: number;
    unit_price: number;
    total: number;
    variant_id: string;
    product_id: string;
}

export interface Cart {
    id: string;
    email: string | null;
    customer_id: string | null;
    items: CartItem[];
    region_id: string | null;
    currency_code: string;
    subtotal: number;
    total: number;
    shipping_total: number;
    discount_total: number;
    tax_total: number;
    shipping_address: ShippingAddress | null;
    billing_address: ShippingAddress | null;
}

export interface ShippingAddress {
    first_name: string;
    last_name: string;
    phone: string;
    address_1: string;
    address_2?: string;
    city: string;
    province: string;
    postal_code: string;
    country_code: string;
}

export interface Order {
    id: string;
    display_id: number;
    status: string;
    email: string;
    created_at: string;
    total: number;
    subtotal: number;
    shipping_total: number;
    items: CartItem[];
    shipping_address: ShippingAddress | null;
}

interface CartResponse {
    cart: Cart;
}

interface OrderResponse {
    order: Order;
}

// ============================================
// Cart ID 管理
// ============================================

const CART_ID_KEY = 'medusa_cart_id';

export function getStoredCartId(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(CART_ID_KEY);
}

export function setStoredCartId(cartId: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CART_ID_KEY, cartId);
}

export function clearStoredCartId(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(CART_ID_KEY);
}

// ============================================
// API 函數
// ============================================

async function cartFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(PUBLISHABLE_API_KEY && { 'x-publishable-api-key': PUBLISHABLE_API_KEY }),
        ...options.headers,
    };

    const url = `${MEDUSA_BACKEND_URL}${endpoint}`;
    console.log('[Cart API Request]', options.method || 'GET', url);

    try {
        const response = await fetch(url, {
            ...options,
            headers,
            credentials: 'include',
        });

        const text = await response.text();
        console.log('[Cart API Response]', response.status, text.substring(0, 500));

        if (!response.ok) {
            let errorData: Record<string, unknown> = {};
            try {
                errorData = text ? JSON.parse(text) : {};
            } catch {
                errorData = { rawResponse: text };
            }

            console.error('[Cart API Error]', {
                url,
                method: options.method || 'GET',
                status: response.status,
                statusText: response.statusText,
                error: errorData,
            });

            // 提供更具體的錯誤訊息
            const errorMessage = (errorData as Record<string, string>).message ||
                (errorData as Record<string, string>).error ||
                JSON.stringify(errorData);

            if (response.status === 404) {
                throw new Error(`找不到資源 (404): ${errorMessage}`);
            } else if (response.status === 400) {
                throw new Error(`請求參數錯誤 (400): ${errorMessage}`);
            } else if (response.status === 401 || response.status === 403) {
                throw new Error('權限不足，請重新登入');
            } else {
                throw new Error(`API 錯誤 (${response.status}): ${errorMessage}`);
            }
        }

        if (!text) return {} as T;
        return JSON.parse(text);
    } catch (error) {
        if (error instanceof TypeError && error.message.includes('fetch')) {
            console.error('[Cart API Network Error] 無法連接到 Medusa 後端:', MEDUSA_BACKEND_URL);
            throw new Error('無法連接到後端服務，請確認 Medusa 是否正在運行');
        }
        throw error;
    }
}

/**
 * 建立新購物車
 */
export async function createCart(): Promise<Cart> {
    const response = await cartFetch<CartResponse>('/store/carts', {
        method: 'POST',
        body: JSON.stringify({
            region_id: await getDefaultRegionId(),
        }),
    });

    setStoredCartId(response.cart.id);
    return response.cart;
}

/**
 * 取得購物車
 */
export async function getCart(cartId: string): Promise<Cart | null> {
    try {
        const response = await cartFetch<CartResponse>(`/store/carts/${cartId}`);
        return response.cart;
    } catch {
        clearStoredCartId();
        return null;
    }
}

/**
 * 取得或建立購物車
 */
export async function getOrCreateCart(): Promise<Cart> {
    const storedCartId = getStoredCartId();

    if (storedCartId) {
        const cart = await getCart(storedCartId);
        if (cart) return cart;
    }

    return createCart();
}

/**
 * 加入商品到購物車
 */
export async function addLineItem(
    cartId: string,
    variantId: string,
    quantity: number = 1
): Promise<Cart> {
    const response = await cartFetch<CartResponse>(`/store/carts/${cartId}/line-items`, {
        method: 'POST',
        body: JSON.stringify({
            variant_id: variantId,
            quantity,
        }),
    });
    return response.cart;
}

/**
 * 更新購物車商品數量
 */
export async function updateLineItem(
    cartId: string,
    lineItemId: string,
    quantity: number
): Promise<Cart> {
    const response = await cartFetch<CartResponse>(
        `/store/carts/${cartId}/line-items/${lineItemId}`,
        {
            method: 'POST',
            body: JSON.stringify({ quantity }),
        }
    );
    return response.cart;
}

/**
 * 移除購物車商品
 */
export async function removeLineItem(
    cartId: string,
    lineItemId: string
): Promise<Cart> {
    const response = await cartFetch<CartResponse>(
        `/store/carts/${cartId}/line-items/${lineItemId}`,
        {
            method: 'DELETE',
        }
    );
    return response.cart;
}

/**
 * 更新購物車資訊（email、地址等）
 */
export async function updateCart(
    cartId: string,
    data: {
        email?: string;
        shipping_address?: Partial<ShippingAddress>;
        billing_address?: Partial<ShippingAddress>;
    }
): Promise<Cart> {
    const response = await cartFetch<CartResponse>(`/store/carts/${cartId}`, {
        method: 'POST',
        body: JSON.stringify(data),
    });
    return response.cart;
}

/**
 * 完成訂單
 */
export async function completeCart(cartId: string): Promise<Order> {
    const response = await cartFetch<OrderResponse>(`/store/carts/${cartId}/complete`, {
        method: 'POST',
    });

    // 清除購物車 ID，因為已經轉換為訂單
    clearStoredCartId();

    return response.order;
}

/**
 * 取得訂單詳情
 */
export async function getOrder(orderId: string): Promise<Order | null> {
    try {
        const response = await cartFetch<OrderResponse>(`/store/orders/${orderId}`);
        return response.order;
    } catch {
        return null;
    }
}

/**
 * 取得會員訂單歷史
 */
export async function getCustomerOrders(): Promise<Order[]> {
    try {
        const response = await cartFetch<{ orders: Order[] }>('/store/orders');
        return response.orders || [];
    } catch {
        return [];
    }
}

// ============================================
// Helper 函數
// ============================================

let cachedRegionId: string | null = null;

async function getDefaultRegionId(): Promise<string> {
    if (cachedRegionId) return cachedRegionId;

    try {
        const response = await cartFetch<{ regions: { id: string }[] }>('/store/regions');
        if (response.regions?.length > 0) {
            cachedRegionId = response.regions[0].id;
            return cachedRegionId;
        }
    } catch (error) {
        console.error('Failed to get regions:', error);
    }

    throw new Error('No region available');
}

/**
 * 計算購物車商品總數
 */
export function getCartItemCount(cart: Cart | null): number {
    if (!cart?.items) return 0;
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * 格式化價格（統一使用台幣 TWD）
 * TWD 沒有小數點，直接顯示整數
 * @param amount 金額（整數，單位：元）
 */
export function formatPrice(amount: number): string {
    return `NT$ ${Math.round(amount).toLocaleString('zh-TW')}`;
}
