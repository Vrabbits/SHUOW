'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { updateCustomerMetadata } from '@/lib/auth';

interface ProfilePhotoUploadProps {
    currentAvatarUrl?: string;
    onUploadSuccess?: (url: string) => void;
}

export default function ProfilePhotoUpload({
    currentAvatarUrl,
    onUploadSuccess,
}: ProfilePhotoUploadProps) {
    const { refreshUser } = useAuth();
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const displayUrl = previewUrl || currentAvatarUrl;

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // 檢查檔案大小（限制 500KB，因為要存在 metadata）
        if (file.size > 500 * 1024) {
            alert('圖片大小不能超過 500KB');
            return;
        }

        // 檢查檔案類型
        if (!file.type.startsWith('image/')) {
            alert('請選擇圖片檔案');
            return;
        }

        setIsUploading(true);

        try {
            // 轉換為 Base64
            const base64 = await fileToBase64(file);
            setPreviewUrl(base64);

            // 儲存到 metadata
            await updateCustomerMetadata({ avatar_url: base64 });
            await refreshUser();

            onUploadSuccess?.(base64);
        } catch (error) {
            console.error('Upload failed:', error);
            alert('上傳失敗，請稍後再試');
            setPreviewUrl(null);
        } finally {
            setIsUploading(false);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <button
                onClick={handleClick}
                disabled={isUploading}
                className="relative group"
            >
                <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-primary-300 to-rose-gold flex items-center justify-center shadow-soft">
                    {displayUrl ? (
                        <img
                            src={displayUrl}
                            alt="頭像"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span className="text-white font-semibold text-3xl">M</span>
                    )}
                </div>

                {/* 編輯覆蓋層 */}
                <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>

                {/* 上傳中狀態 */}
                {isUploading && (
                    <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                )}
            </button>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />

            <p className="text-sm text-text-muted">點擊更換頭像（限 500KB）</p>
        </div>
    );
}

// 將檔案轉換為 Base64
function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}
