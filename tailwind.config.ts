import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // 主色調 - 柔和粉色系
                primary: {
                    50: "#FFFAF8",
                    100: "#FFF5F0",
                    200: "#F5E6E0",
                    300: "#E8D5CF",
                    400: "#D4B8AD",
                    500: "#B8A394",
                    600: "#9A8578",
                    700: "#7A6A5F",
                    800: "#5A4F47",
                    900: "#4A3F35",
                },
                // 玫瑰金強調色
                rose: {
                    gold: "#B8A394",
                    light: "#D4C4B8",
                    dark: "#8A7668",
                },
                // 背景色
                cream: "#FFFAF8",
                // 文字色
                text: {
                    primary: "#4A3F35",
                    secondary: "#7A6A5F",
                    muted: "#9A8578",
                },
            },
            fontFamily: {
                sans: ["Inter", "Noto Sans TC", "sans-serif"],
            },
            borderRadius: {
                soft: "1rem",
                softer: "1.5rem",
            },
            boxShadow: {
                soft: "0 4px 20px rgba(74, 63, 53, 0.08)",
                hover: "0 8px 30px rgba(74, 63, 53, 0.12)",
            },
        },
    },
    plugins: [],
};

export default config;
