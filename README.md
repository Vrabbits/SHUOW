# Linger - 女性二手內衣選物平台

溫柔的二手內衣選物平台，讓每件內衣都能找到下一個珍惜它的主人。

## 技術棧

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 開啟瀏覽器
open http://localhost:3000
```

## 專案結構

```
src/
├── app/                 # Next.js App Router 頁面
│   ├── page.tsx        # 首頁
│   ├── products/       # 商品列表頁
│   └── layout.tsx      # 根佈局
├── components/         # React 元件
│   └── ui/             # UI 元件
├── data/               # Mock 資料
└── types/              # TypeScript 型別定義
```

## 頁面

- `/` - 首頁（輪播圖、分類入口、精選商品）
- `/products` - 商品列表（含分類篩選）

## API 文件

詳見 [docs/api-schema.md](./docs/api-schema.md)

## License

MIT
