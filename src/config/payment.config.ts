/**
 * 付款配置
 * 管理金流開關、銀行轉帳資訊、Telegram 通知設定
 */

export const paymentConfig = {
    // ============================================
    // 第三方金流開關
    // ============================================
    enableThirdPartyPayment: false, // 設為 true 啟用第三方金流（綠界、藍新等）

    // 第三方金流設定（未來擴充用）
    thirdPartyPayment: {
        provider: 'ecpay' as 'ecpay' | 'newebpay' | 'linepay',
        merchantId: process.env.PAYMENT_MERCHANT_ID || '',
        hashKey: process.env.PAYMENT_HASH_KEY || '',
        hashIV: process.env.PAYMENT_HASH_IV || '',
        isProduction: process.env.NODE_ENV === 'production',
    },

    // ============================================
    // 銀行轉帳資訊
    // ============================================
    bankTransfer: {
        bankName: '國泰世華銀行',
        bankCode: '013',
        accountNumber: '1234-5678-9012-3456',
        accountHolder: 'Mark的尋寶屋',
        paymentDeadlineDays: 3, // 付款期限（天）
    },

    // ============================================
    // Telegram 通知設定
    // ============================================
    telegram: {
        enabled: true,
        botToken: process.env.TG_BOT_TOKEN || '',
        chatId: process.env.TG_CHAT_ID || '',
    },

    // ============================================
    // 配送方式
    // ============================================
    shipping: {
        defaultMethod: 'store-pickup' as 'store-pickup' | 'home-delivery',
        storeTypes: [
            { id: 'seven', name: '7-ELEVEN', icon: '🏪' },
            { id: 'family', name: '全家', icon: '🏬' },
            { id: 'hilife', name: '萊爾富', icon: '🏢' },
            { id: 'ok', name: 'OK超商', icon: '🏠' },
        ],
    },
};

// 類型匯出
export type StoreType = 'seven' | 'family' | 'hilife' | 'ok';
export type ShippingMethod = 'store-pickup' | 'home-delivery';
export type PaymentProvider = 'ecpay' | 'newebpay' | 'linepay';
