/**
 * Telegram 通知 API 路由
 * POST /api/notify - 發送訂單通知到 Telegram
 */

import { NextRequest, NextResponse } from 'next/server';
import { sendOrderNotification } from '@/lib/telegram';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const {
            orderId,
            displayId,
            email,
            phone,
            total,
            items,
            shippingMethod,
            storeInfo,
            address,
            createdAt,
        } = body;

        // 驗證必要欄位
        if (!orderId || !email || !total || !items) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // 發送通知
        const success = await sendOrderNotification({
            orderId,
            displayId: displayId || orderId.slice(-8),
            email,
            phone,
            total,
            items,
            shippingMethod: shippingMethod || 'store-pickup',
            storeInfo,
            address,
            createdAt: createdAt || new Date().toISOString(),
        });

        if (success) {
            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json(
                { success: false, error: 'Failed to send notification' },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error('[API] Notification error:', error);
        return NextResponse.json(
            { success: false, error: 'Internal server error' },
            { status: 500 }
        );
    }
}
