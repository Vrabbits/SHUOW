# Frontend API Schema 文件

## 概述

本文件定義了「Linger 女性二手內衣選物平台」前端所需的 API 資料結構。
後端開發時請依照以下 TypeScript Interface 回傳對應的 JSON 格式。

---

## 型別定義

### 基礎類型

```typescript
/**
 * 商品分類
 * - tops: 上著（胸罩、運動內衣等）
 * - bottoms: 下著（內褲、高腰褲等）
 */
type ProductCategory = 'tops' | 'bottoms';

/**
 * 商品狀態評級
 * - new: 全新（吊牌未拆）
 * - like-new: 近全新（穿過1-2次）
 * - good: 良好（有輕微使用痕跡）
 * - fair: 尚可（有明顯使用痕跡）
 */
type ProductCondition = 'new' | 'like-new' | 'good' | 'fair';
```

### Product Interface

```typescript
interface Product {
  /** 商品唯一識別碼 */
  id: string;
  
  /** 商品名稱 */
  name: string;
  
  /** 品牌名稱 */
  brand: string;
  
  /** 商品分類 */
  category: ProductCategory;
  
  /** 售價（TWD） */
  price: number;
  
  /** 原價（TWD），選填 */
  originalPrice?: number;
  
  /** 商品狀態 */
  condition: ProductCondition;
  
  /** 尺寸（如 "75B", "M", "S"） */
  size: string;
  
  /** 顏色 */
  color: string;
  
  /** 商品描述 */
  description: string;
  
  /** 商品圖片 URL 陣列（至少一張） */
  images: string[];
  
  /** 是否為精選商品 */
  isFeatured: boolean;
  
  /** 建立時間（ISO 8601 格式） */
  createdAt: string;
}
```

### CarouselItem Interface

```typescript
interface CarouselItem {
  /** 輪播項目唯一識別碼 */
  id: string;
  
  /** 關聯商品 ID */
  productId: string;
  
  /** 輪播標題（如 "本週精選"） */
  title: string;
  
  /** 輪播副標題（如商品名稱） */
  subtitle: string;
  
  /** 輪播圖片 URL（建議尺寸 1200x600） */
  image: string;
  
  /** 連結目標 URL */
  linkUrl: string;
}
```

---

## API Endpoints 建議

### GET /api/products

取得商品列表

**Query Parameters:**
| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| category | string | 否 | 篩選分類：`tops` \| `bottoms` |
| page | number | 否 | 頁碼，預設 1 |
| pageSize | number | 否 | 每頁筆數，預設 12 |
| featured | boolean | 否 | 僅回傳精選商品 |

**Response:**
```json
{
  "products": [
    {
      "id": "prod-001",
      "name": "蕾絲花邊無鋼圈內衣",
      "brand": "Wacoal",
      "category": "tops",
      "price": 680,
      "originalPrice": 1580,
      "condition": "like-new",
      "size": "75B",
      "color": "裸粉色",
      "description": "華歌爾經典款蕾絲內衣...",
      "images": ["https://..."],
      "isFeatured": true,
      "createdAt": "2026-01-28T10:00:00Z"
    }
  ],
  "total": 50,
  "page": 1,
  "pageSize": 12
}
```

### GET /api/products/:id

取得單一商品詳情

**Response:**
```json
{
  "id": "prod-001",
  "name": "蕾絲花邊無鋼圈內衣",
  ...
}
```

### GET /api/carousel

取得首頁輪播資料

**Response:**
```json
{
  "items": [
    {
      "id": "carousel-001",
      "productId": "prod-001",
      "title": "本週精選",
      "subtitle": "Wacoal 蕾絲花邊無鋼圈內衣",
      "image": "https://...",
      "linkUrl": "/products/prod-001"
    }
  ]
}
```

---

## 狀態碼

| 狀態碼 | 說明 |
|--------|------|
| 200 | 成功 |
| 400 | 請求參數錯誤 |
| 404 | 資源不存在 |
| 500 | 伺服器錯誤 |

---

## 備註

- 所有價格單位為新台幣（TWD）
- 圖片 URL 建議使用 CDN
- 時間格式統一使用 ISO 8601
