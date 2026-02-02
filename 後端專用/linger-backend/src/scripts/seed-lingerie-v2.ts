import { ExecArgs } from "@medusajs/framework/types";
import {
    ContainerRegistrationKeys,
    Modules,
    ProductStatus,
} from "@medusajs/framework/utils";
import {
    createProductCategoriesWorkflow,
    createProductsWorkflow,
} from "@medusajs/medusa/core-flows";

/**
 * Seed 腳本：建立內衣商城的五分類示範商品
 * 分類：上著、下著、襪子、泳衣、連身式內衣
 * 執行方式：npx medusa exec ./src/scripts/seed-lingerie-v2.ts
 */
export default async function seedLingerieDataV2({ container }: ExecArgs) {
    const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
    const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);
    const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT);

    logger.info("開始建立內衣商城示範資料 V2（五分類）...");

    // 取得預設 Sales Channel
    const salesChannels = await salesChannelModuleService.listSalesChannels({
        name: "Default Sales Channel",
    });
    const defaultSalesChannel = salesChannels[0];

    if (!defaultSalesChannel) {
        logger.error("找不到 Default Sales Channel，請先執行基礎 seed");
        return;
    }

    // 取得 Shipping Profile
    const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({
        type: "default",
    });
    const shippingProfile = shippingProfiles[0];

    if (!shippingProfile) {
        logger.error("找不到 Shipping Profile，請先執行基礎 seed");
        return;
    }

    // ============================================
    // 建立分類
    // ============================================
    logger.info("建立商品分類（五分類）...");

    const { result: categoryResult } = await createProductCategoriesWorkflow(
        container
    ).run({
        input: {
            product_categories: [
                { name: "上著", handle: "tops", is_active: true },
                { name: "下著", handle: "bottoms", is_active: true },
                { name: "襪子", handle: "socks", is_active: true },
                { name: "泳衣", handle: "swimwear", is_active: true },
                { name: "連身式內衣", handle: "bodysuits", is_active: true },
            ],
        },
    });

    const topsCategory = categoryResult.find((c) => c.handle === "tops")!;
    const bottomsCategory = categoryResult.find((c) => c.handle === "bottoms")!;
    const socksCategory = categoryResult.find((c) => c.handle === "socks")!;
    const swimwearCategory = categoryResult.find((c) => c.handle === "swimwear")!;
    const bodysuitsCat = categoryResult.find((c) => c.handle === "bodysuits")!;

    logger.info(`分類建立完成: ${categoryResult.map((c) => c.name).join(", ")}`);

    // ============================================
    // 建立示範商品（15件，每分類3件）
    // ============================================
    logger.info("建立示範商品...");

    await createProductsWorkflow(container).run({
        input: {
            products: [
                // ========== 上著 (tops) - 3件 ==========
                {
                    title: "Wacoal 蕾絲花邊無鋼圈內衣",
                    handle: "wacoal-lace-bralette",
                    description: "華歌爾經典款蕾絲內衣，柔軟舒適的無鋼圈設計，適合日常穿著。採用高級蕾絲材質，透氣不悶熱。",
                    subtitle: "75B / 裸粉色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [topsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1617331140180-e8262094733a?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Wacoal",
                        condition: "like-new",
                        size: "75B",
                        color: "裸粉色",
                        originalPrice: 1580,
                        isFeatured: true,
                        providerInfo: { height: 162, weight: 52, bust: 82, waist: 64, hip: 88 },
                    },
                    options: [{ title: "Size", values: ["75B"] }],
                    variants: [
                        {
                            title: "75B",
                            sku: "WACOAL-LACE-75B",
                            options: { Size: "75B" },
                            prices: [{ amount: 680, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Triumph 法式三角杯薄款內衣",
                    handle: "triumph-french-bra",
                    description: "黛安芬法式優雅款，透氣薄款設計，適合夏季穿著。經典三角杯型，展現自然胸型。",
                    subtitle: "70A / 象牙白",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [topsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Triumph",
                        condition: "good",
                        size: "70A",
                        color: "象牙白",
                        originalPrice: 1280,
                        isFeatured: true,
                        providerInfo: { height: 158, weight: 45, bust: 76, waist: 60, hip: 84 },
                    },
                    options: [{ title: "Size", values: ["70A"] }],
                    variants: [
                        {
                            title: "70A",
                            sku: "TRIUMPH-FRENCH-70A",
                            options: { Size: "70A" },
                            prices: [{ amount: 520, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Aubade 絲質聚攏型內衣",
                    handle: "aubade-silk-bra",
                    description: "法國 Aubade 絲質內衣，精緻刺繡，高質感呈現。聚攏設計展現迷人曲線。",
                    subtitle: "80C / 酒紅色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [topsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Aubade",
                        condition: "like-new",
                        size: "80C",
                        color: "酒紅色",
                        originalPrice: 2200,
                        isFeatured: true,
                        providerInfo: { height: 168, weight: 55, bust: 86, waist: 66, hip: 90 },
                    },
                    options: [{ title: "Size", values: ["80C"] }],
                    variants: [
                        {
                            title: "80C",
                            sku: "AUBADE-SILK-80C",
                            options: { Size: "80C" },
                            prices: [{ amount: 890, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },

                // ========== 下著 (bottoms) - 3件 ==========
                {
                    title: "La Perla 高腰蕾絲內褲",
                    handle: "laperla-lace-panty",
                    description: "La Perla 高腰蕾絲內褲，全新未拆封。精緻義大利工藝，奢華舒適兼具。",
                    subtitle: "M / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bottomsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "La Perla",
                        condition: "new",
                        size: "M",
                        color: "黑色",
                        originalPrice: 980,
                        isFeatured: true,
                        providerInfo: { height: 165, weight: 50, bust: 84, waist: 62, hip: 88 },
                    },
                    options: [{ title: "Size", values: ["M"] }],
                    variants: [
                        {
                            title: "M",
                            sku: "LAPERLA-LACE-M",
                            options: { Size: "M" },
                            prices: [{ amount: 450, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Calvin Klein 無痕中腰內褲",
                    handle: "ck-seamless-panty",
                    description: "CK 經典無痕款，雷射切邊，穿著無束縛感。彈性極佳，適合各種場合。",
                    subtitle: "L / 膚色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bottomsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Calvin Klein",
                        condition: "good",
                        size: "L",
                        color: "膚色",
                        originalPrice: 650,
                        isFeatured: false,
                        providerInfo: { height: 170, weight: 58, bust: 88, waist: 68, hip: 94 },
                    },
                    options: [{ title: "Size", values: ["L"] }],
                    variants: [
                        {
                            title: "L",
                            sku: "CK-SEAMLESS-L",
                            options: { Size: "L" },
                            prices: [{ amount: 320, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Agent Provocateur 蕾絲丁字褲",
                    handle: "ap-lace-thong",
                    description: "AP 經典蕾絲款，全新附吊牌，精緻禮盒包裝。英國頂級品牌，性感與質感兼具。",
                    subtitle: "S / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bottomsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Agent Provocateur",
                        condition: "new",
                        size: "S",
                        color: "黑色",
                        originalPrice: 1500,
                        isFeatured: false,
                        providerInfo: { height: 160, weight: 48, bust: 80, waist: 58, hip: 84 },
                    },
                    options: [{ title: "Size", values: ["S"] }],
                    variants: [
                        {
                            title: "S",
                            sku: "AP-LACE-S",
                            options: { Size: "S" },
                            prices: [{ amount: 580, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },

                // ========== 襪子 (socks) - 3件 ==========
                {
                    title: "Wolford 絲滑透膚絲襪",
                    handle: "wolford-sheer-stockings",
                    description: "Wolford 頂級絲襪，10D 超薄透膚設計，奧地利製造。極致細緻的穿著體驗。",
                    subtitle: "M / 膚色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [socksCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Wolford",
                        condition: "new",
                        size: "M",
                        color: "膚色",
                        originalPrice: 1200,
                        isFeatured: false,
                        providerInfo: { height: 165, weight: 52, bust: 84, waist: 64, hip: 88 },
                    },
                    options: [{ title: "Size", values: ["M"] }],
                    variants: [
                        {
                            title: "M",
                            sku: "WOLFORD-SHEER-M",
                            options: { Size: "M" },
                            prices: [{ amount: 580, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Fogal 蕾絲邊大腿襪",
                    handle: "fogal-lace-thigh-high",
                    description: "瑞士 Fogal 大腿襪，精緻蕾絲邊設計，矽膠止滑邊。優雅性感的完美選擇。",
                    subtitle: "S / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [socksCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Fogal",
                        condition: "like-new",
                        size: "S",
                        color: "黑色",
                        originalPrice: 980,
                        isFeatured: false,
                        providerInfo: { height: 160, weight: 48, bust: 80, waist: 60, hip: 86 },
                    },
                    options: [{ title: "Size", values: ["S"] }],
                    variants: [
                        {
                            title: "S",
                            sku: "FOGAL-LACE-S",
                            options: { Size: "S" },
                            prices: [{ amount: 420, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Calzedonia 網格漁網襪",
                    handle: "calzedonia-fishnet",
                    description: "義大利 Calzedonia 經典漁網襪，時尚百搭款式。耐穿不易破損，展現腿部線條。",
                    subtitle: "均碼 / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [socksCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1596389662344-c7f10c22dc27?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1596389662344-c7f10c22dc27?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Calzedonia",
                        condition: "good",
                        size: "均碼",
                        color: "黑色",
                        originalPrice: 450,
                        isFeatured: false,
                        providerInfo: { height: 163, weight: 50, bust: 82, waist: 62, hip: 86 },
                    },
                    options: [{ title: "Size", values: ["均碼"] }],
                    variants: [
                        {
                            title: "均碼",
                            sku: "CALZEDONIA-FISH-F",
                            options: { Size: "均碼" },
                            prices: [{ amount: 180, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },

                // ========== 泳衣 (swimwear) - 3件 ==========
                {
                    title: "Seafolly 豹紋三角比基尼",
                    handle: "seafolly-leopard-bikini",
                    description: "澳洲 Seafolly 經典豹紋比基尼套組，含上下兩件。時尚設計適合海灘度假。",
                    subtitle: "S / 棕色豹紋",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [swimwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1570976447640-ac859083963f?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1570976447640-ac859083963f?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Seafolly",
                        condition: "like-new",
                        size: "S",
                        color: "棕色豹紋",
                        originalPrice: 2800,
                        isFeatured: true,
                        providerInfo: { height: 160, weight: 48, bust: 80, waist: 60, hip: 86 },
                    },
                    options: [{ title: "Size", values: ["S"] }],
                    variants: [
                        {
                            title: "S",
                            sku: "SEAFOLLY-LEO-S",
                            options: { Size: "S" },
                            prices: [{ amount: 1280, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Speedo 競賽型連身泳衣",
                    handle: "speedo-racing-swimsuit",
                    description: "Speedo 專業競賽款連身泳衣，流線型設計減少水阻。適合訓練及比賽使用。",
                    subtitle: "M / 寶藍色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [swimwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Speedo",
                        condition: "good",
                        size: "M",
                        color: "寶藍色",
                        originalPrice: 1800,
                        isFeatured: false,
                        providerInfo: { height: 168, weight: 55, bust: 86, waist: 66, hip: 90 },
                    },
                    options: [{ title: "Size", values: ["M"] }],
                    variants: [
                        {
                            title: "M",
                            sku: "SPEEDO-RACE-M",
                            options: { Size: "M" },
                            prices: [{ amount: 780, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Zimmermann 荷葉邊比基尼",
                    handle: "zimmermann-ruffle-bikini",
                    description: "澳洲設計師品牌 Zimmermann 荷葉邊比基尼，浪漫度假風格。全新附吊牌。",
                    subtitle: "XS / 白色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [swimwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Zimmermann",
                        condition: "new",
                        size: "XS",
                        color: "白色",
                        originalPrice: 4500,
                        isFeatured: true,
                        providerInfo: { height: 158, weight: 45, bust: 78, waist: 58, hip: 82 },
                    },
                    options: [{ title: "Size", values: ["XS"] }],
                    variants: [
                        {
                            title: "XS",
                            sku: "ZIMMER-RUFFLE-XS",
                            options: { Size: "XS" },
                            prices: [{ amount: 2280, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },

                // ========== 連身式內衣 (bodysuits) - 3件 ==========
                {
                    title: "Wolford 經典黑色緊身衣",
                    handle: "wolford-classic-bodysuit",
                    description: "Wolford 經典款緊身連體衣，無縫設計穿著舒適。高彈力面料完美修飾身形。",
                    subtitle: "M / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bodysuitsCat.id],
                    thumbnail: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Wolford",
                        condition: "like-new",
                        size: "M",
                        color: "黑色",
                        originalPrice: 3200,
                        isFeatured: true,
                        providerInfo: { height: 165, weight: 52, bust: 84, waist: 64, hip: 88 },
                    },
                    options: [{ title: "Size", values: ["M"] }],
                    variants: [
                        {
                            title: "M",
                            sku: "WOLFORD-BODY-M",
                            options: { Size: "M" },
                            prices: [{ amount: 1580, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Spanx 塑身連體衣",
                    handle: "spanx-shaping-bodysuit",
                    description: "Spanx 塑身連體衣，強力收腹設計。無痕版型適合搭配各種服裝，塑造完美曲線。",
                    subtitle: "L / 膚色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bodysuitsCat.id],
                    thumbnail: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Spanx",
                        condition: "good",
                        size: "L",
                        color: "膚色",
                        originalPrice: 2500,
                        isFeatured: false,
                        defects: "標籤處有輕微褪色",
                        providerInfo: { height: 170, weight: 58, bust: 88, waist: 68, hip: 94 },
                    },
                    options: [{ title: "Size", values: ["L"] }],
                    variants: [
                        {
                            title: "L",
                            sku: "SPANX-SHAPE-L",
                            options: { Size: "L" },
                            prices: [{ amount: 980, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Cosabella 蕾絲連體衣",
                    handle: "cosabella-lace-bodysuit",
                    description: "義大利 Cosabella 蕾絲連體內衣，優雅性感設計。薄透蕾絲搭配柔軟絲質內裡。",
                    subtitle: "S / 酒紅色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [bodysuitsCat.id],
                    thumbnail: "https://images.unsplash.com/photo-1614940403072-4ec53be5018d?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1614940403072-4ec53be5018d?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Cosabella",
                        condition: "new",
                        size: "S",
                        color: "酒紅色",
                        originalPrice: 2800,
                        isFeatured: false,
                        providerInfo: { height: 160, weight: 48, bust: 80, waist: 60, hip: 86 },
                    },
                    options: [{ title: "Size", values: ["S"] }],
                    variants: [
                        {
                            title: "S",
                            sku: "COSABELLA-LACE-S",
                            options: { Size: "S" },
                            prices: [{ amount: 1380, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
            ],
        },
    });

    logger.info("✅ 內衣商城示範資料 V2 建立完成！");
    logger.info("已建立 5 個分類：上著、下著、襪子、泳衣、連身式內衣");
    logger.info("已建立 15 件示範商品（每分類 3 件）");
}
