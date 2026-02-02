import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
    title: "Mark的尋寶屋 | 女性二手內衣選物平台",
    description: "Mark的尋寶屋是一個溫柔的二手內衣選物平台，讓每件內衣都能找到下一個珍惜它的主人。精選各大品牌二手內衣，品質保證，價格實惠。",
    keywords: ["二手內衣", "女性內衣", "選物", "Wacoal", "Triumph", "內衣平台"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="zh-TW">
            <body className="min-h-screen flex flex-col">
                <Providers>
                    <Header />
                    <main className="flex-grow">
                        {children}
                    </main>
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}

