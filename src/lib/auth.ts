/**
 * 認證服務層
 * 處理 Medusa V2 Customer 認證
 */

const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:9000';
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || '';

// ============================================
// 類型定義
// ============================================

export interface ShippingAddress {
    recipient: string;
    postal_code: string;
    city: string;
    district: string;
    address: string;
}

export interface StorePickup {
    store_type: 'seven' | 'family' | 'hilife' | 'ok';
    store_name: string;
    store_id: string;
}

export interface CustomerMetadata {
    avatar_url?: string;
    phone?: string;
    shipping_address?: ShippingAddress;
    store_pickup?: StorePickup;
    bank_account_last5?: string;
    birthday?: string;
    gender?: 'male' | 'female' | 'other';
}

export interface Customer {
    id: string;
    email: string;
    first_name: string | null;
    last_name: string | null;
    phone: string | null;
    metadata?: CustomerMetadata;
    created_at: string;
    updated_at: string;
}

export interface AuthResponse {
    token: string;
}

export interface CustomerResponse {
    customer: Customer;
}

// ============================================
// Token 管理
// ============================================

const TOKEN_KEY = 'medusa_customer_token';

export function getStoredToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
}

// ============================================
// API 函數
// ============================================

async function authFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getStoredToken();

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(PUBLISHABLE_API_KEY && { 'x-publishable-api-key': PUBLISHABLE_API_KEY }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
    };

    const response = await fetch(`${MEDUSA_BACKEND_URL}${endpoint}`, {
        ...options,
        headers,
        credentials: 'include',
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(error.message || `API Error: ${response.status}`);
    }

    // 處理空回應
    const text = await response.text();
    if (!text) return {} as T;

    return JSON.parse(text);
}

/**
 * 註冊新會員
 */
export async function registerCustomer(
    email: string,
    password: string,
    firstName?: string,
    lastName?: string
): Promise<Customer> {
    // Step 1: 取得註冊 token
    const authResponse = await authFetch<AuthResponse>(
        '/auth/customer/emailpass/register',
        {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }
    );

    // Step 2: 儲存 token
    setStoredToken(authResponse.token);

    // Step 3: 建立客戶資料
    const customerResponse = await authFetch<CustomerResponse>(
        '/store/customers',
        {
            method: 'POST',
            body: JSON.stringify({
                email,
                first_name: firstName || '',
                last_name: lastName || '',
            }),
        }
    );

    return customerResponse.customer;
}

/**
 * 登入會員
 */
export async function loginCustomer(
    email: string,
    password: string
): Promise<Customer> {
    // Step 1: 取得登入 token
    const authResponse = await authFetch<AuthResponse>(
        '/auth/customer/emailpass',
        {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }
    );

    // Step 2: 儲存 token
    setStoredToken(authResponse.token);

    // Step 3: 取得客戶資料
    const customer = await getCurrentCustomer();
    if (!customer) {
        throw new Error('Failed to fetch customer data');
    }

    return customer;
}

/**
 * 登出
 */
export async function logoutCustomer(): Promise<void> {
    try {
        await authFetch('/auth/session', { method: 'DELETE' });
    } catch {
        // 忽略登出錯誤
    }
    clearStoredToken();
}

/**
 * 取得當前登入會員
 */
export async function getCurrentCustomer(): Promise<Customer | null> {
    try {
        const response = await authFetch<CustomerResponse>('/store/customers/me');
        return response.customer;
    } catch {
        return null;
    }
}

/**
 * 更新會員資料
 */
export async function updateCustomer(data: {
    first_name?: string;
    last_name?: string;
    phone?: string;
    metadata?: CustomerMetadata;
}): Promise<Customer> {
    const response = await authFetch<CustomerResponse>('/store/customers/me', {
        method: 'POST',
        body: JSON.stringify(data),
    });
    return response.customer;
}

/**
 * 更新會員 metadata（會自動合併）
 */
export async function updateCustomerMetadata(
    metadata: Partial<CustomerMetadata>
): Promise<Customer> {
    return updateCustomer({ metadata: metadata as CustomerMetadata });
}

/**
 * 檢查是否已登入
 */
export function isAuthenticated(): boolean {
    return !!getStoredToken();
}
