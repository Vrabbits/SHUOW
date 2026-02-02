/**
 * Telegram Bot 通知服務
 * 發送新訂單通知到 Telegram
 */

import { paymentConfig } from '@/config/payment.config';

interface OrderNotificationData {
    orderId: string;
    displayId: string | number;
    email: string;
    phone?: string;
    total: number;
    items: Array<{
        title: string;
        quantity: number;
        price: number;
    }>;
    shippingMethod: 'store-pickup' | 'home-delivery';
    storeInfo?: {
        type: string;
        name: string;
        id: string;
    };
    address?: {
        city: string;
        district: string;
        address: string;
    };
    createdAt: string;
}

/**
 * 格式化訂單通知訊息
 */
function formatOrderMessage(order: OrderNotificationData): string {
    const itemsList = order.items
        .map(item => `  • ${item.title} x${item.quantity} — NT$ ${item.price.toLocaleString()}`)
        .join('\n');

    const shippingInfo = order.shippingMethod === 'store-pickup'
        ? `🏪 超商取貨：${order.storeInfo?.type || ''} ${order.storeInfo?.name || ''}`
        : `📦 宅配：${order.address?.city || ''}${order.address?.district || ''}${order.address?.address || ''}`;

    return `
🔔 *新訂單通知*

📋 訂單編號：\`#${order.displayId}\`
📧 Email：${order.email}
📱 電話：${order.phone || '未填寫'}

🛍️ *購買商品：*
${itemsList}

💰 *訂單金額：NT$ ${order.total.toLocaleString()}*

📍 *收貨方式：*
${shippingInfo}

⏰ 下單時間：${new Date(order.createdAt).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })}

---
💳 請確認收到匯款後更新訂單狀態
`.trim();
}

/**
 * 發送 Telegram 訊息
 */
async function sendTelegramMessage(message: string): Promise<boolean> {
    const { botToken, chatId, enabled } = paymentConfig.telegram;

    if (!enabled) {
        console.log('[TG] Telegram notification is disabled');
        return false;
    }

    if (!botToken || !chatId) {
        console.warn('[TG] Missing bot token or chat ID');
        return false;
    }

    try {
        const response = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    parse_mode: 'Markdown',
                }),
            }
        );

        if (!response.ok) {
            const error = await response.json();
            console.error('[TG] Failed to send message:', error);
            return false;
        }

        console.log('[TG] Message sent successfully');
        return true;
    } catch (error) {
        console.error('[TG] Error sending message:', error);
        return false;
    }
}

/**
 * 發送新訂單通知
 */
export async function sendOrderNotification(order: OrderNotificationData): Promise<boolean> {
    const message = formatOrderMessage(order);
    return sendTelegramMessage(message);
}

/**
 * 發送測試訊息
 */
export async function sendTestNotification(): Promise<boolean> {
    return sendTelegramMessage('🧪 測試訊息：Mark的尋寶屋 Telegram 通知已連接成功！');
}
