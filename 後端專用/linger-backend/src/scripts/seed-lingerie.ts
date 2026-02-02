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
 * Seed 腳本：建立內衣商城的示範分類與商品
 * 執行方式：npx medusa exec ./src/scripts/seed-lingerie.ts
 */
export default async function seedLingerieData({ container }: ExecArgs) {
    const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
    const query = container.resolve(ContainerRegistrationKeys.QUERY);
    const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);
    const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT);

    logger.info("開始建立內衣商城示範資料...");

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
    logger.info("建立商品分類...");

    const { result: categoryResult } = await createProductCategoriesWorkflow(
        container
    ).run({
        input: {
            product_categories: [
                {
                    name: "內衣",
                    handle: "bras",
                    is_active: true,
                },
                {
                    name: "內褲",
                    handle: "panties",
                    is_active: true,
                },
                {
                    name: "套裝",
                    handle: "sets",
                    is_active: true,
                },
                {
                    name: "睡衣",
                    handle: "sleepwear",
                    is_active: true,
                },
            ],
        },
    });

    const brasCategory = categoryResult.find((c) => c.handle === "bras")!;
    const pantiesCategory = categoryResult.find((c) => c.handle === "panties")!;
    const setsCategory = categoryResult.find((c) => c.handle === "sets")!;
    const sleepwearCategory = categoryResult.find((c) => c.handle === "sleepwear")!;

    logger.info(`分類建立完成: ${categoryResult.map((c) => c.name).join(", ")}`);

    // ============================================
    // 建立示範商品（12件，每分類3件）
    // ============================================
    logger.info("建立示範商品...");

    await createProductsWorkflow(container).run({
        input: {
            products: [
                // ========== 內衣 (bras) - 3件 ==========
                {
                    title: "Wacoal 蕾絲花邊無鋼圈內衣",
                    handle: "wacoal-lace-bralette",
                    description: "華歌爾經典款蕾絲內衣，柔軟舒適的無鋼圈設計，適合日常穿著。採用高級蕾絲材質，透氣不悶熱。",
                    subtitle: "75B / 裸粉色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [brasCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1617331140180-e8262094733a?w=800&h=800&fit=crop" },
                        { url: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Wacoal",
                        condition: "like-new",
                        size: "75B",
                        color: "裸粉色",
                        originalPrice: 1580,
                        isFeatured: true,
                        providerInfo: {
                            height: 162,
                            weight: 52,
                            bust: 82,
                            waist: 64,
                            hip: 88,
                        },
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
                    category_ids: [brasCategory.id],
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
                        providerInfo: {
                            height: 158,
                            weight: 45,
                            bust: 76,
                            waist: 60,
                            hip: 84,
                        },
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
                    category_ids: [brasCategory.id],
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
                        providerInfo: {
                            height: 168,
                            weight: 55,
                            bust: 86,
                            waist: 66,
                            hip: 90,
                        },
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

                // ========== 內褲 (panties) - 3件 ==========
                {
                    title: "La Perla 高腰蕾絲內褲",
                    handle: "laperla-lace-panty",
                    description: "La Perla 高腰蕾絲內褲，全新未拆封。精緻義大利工藝，奢華舒適兼具。",
                    subtitle: "M / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [pantiesCategory.id],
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
                        providerInfo: {
                            height: 165,
                            weight: 50,
                            bust: 84,
                            waist: 62,
                            hip: 88,
                        },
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
                    category_ids: [pantiesCategory.id],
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
                        providerInfo: {
                            height: 170,
                            weight: 58,
                            bust: 88,
                            waist: 68,
                            hip: 94,
                        },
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
                    category_ids: [pantiesCategory.id],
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
                        providerInfo: {
                            height: 160,
                            weight: 48,
                            bust: 80,
                            waist: 58,
                            hip: 84,
                        },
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

                // ========== 套裝 (sets) - 3件 ==========
                {
                    title: "Victoria's Secret 經典蕾絲套組",
                    handle: "vs-lace-set",
                    description: "維多利亞的秘密經典蕾絲內衣褲套組，含內衣與配套內褲。浪漫蕾絲設計，適合特殊場合。",
                    subtitle: "75B+M / 黑色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [setsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1622760807800-66cf1466fc08?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1622760807800-66cf1466fc08?w=800&h=800&fit=crop" },
                        { url: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Victoria's Secret",
                        condition: "like-new",
                        size: "75B+M",
                        color: "黑色",
                        originalPrice: 2500,
                        isFeatured: true,
                        providerInfo: {
                            height: 165,
                            weight: 52,
                            bust: 84,
                            waist: 64,
                            hip: 88,
                        },
                    },
                    options: [{ title: "Size", values: ["75B+M"] }],
                    variants: [
                        {
                            title: "75B+M",
                            sku: "VS-LACE-SET-75BM",
                            options: { Size: "75B+M" },
                            prices: [{ amount: 1280, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Chantelle 法式刺繡套組",
                    handle: "chantelle-embroidery-set",
                    description: "法國 Chantelle 精緻刺繡套組，典雅設計展現女性魅力。舒適版型適合日常穿著。",
                    subtitle: "70C+S / 裸粉色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [setsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1614940403072-4ec53be5018d?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1614940403072-4ec53be5018d?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Chantelle",
                        condition: "good",
                        size: "70C+S",
                        color: "裸粉色",
                        originalPrice: 1800,
                        isFeatured: false,
                        defects: "內衣肩帶有輕微鬆弛",
                        providerInfo: {
                            height: 160,
                            weight: 48,
                            bust: 80,
                            waist: 60,
                            hip: 86,
                        },
                    },
                    options: [{ title: "Size", values: ["70C+S"] }],
                    variants: [
                        {
                            title: "70C+S",
                            sku: "CHANTELLE-EMBR-70CS",
                            options: { Size: "70C+S" },
                            prices: [{ amount: 780, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Simone Perele 絲綢套組",
                    handle: "simone-silk-set",
                    description: "法國 Simone Perele 奢華絲綢套組，採用頂級真絲材質，親膚透氣。全新未穿，附原廠禮盒。",
                    subtitle: "80B+M / 酒紅色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [setsCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Simone Perele",
                        condition: "new",
                        size: "80B+M",
                        color: "酒紅色",
                        originalPrice: 3200,
                        isFeatured: true,
                        providerInfo: {
                            height: 168,
                            weight: 54,
                            bust: 86,
                            waist: 64,
                            hip: 90,
                        },
                    },
                    options: [{ title: "Size", values: ["80B+M"] }],
                    variants: [
                        {
                            title: "80B+M",
                            sku: "SIMONE-SILK-80BM",
                            options: { Size: "80B+M" },
                            prices: [{ amount: 1680, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },

                // ========== 睡衣 (sleepwear) - 3件 ==========
                {
                    title: "Gelato Pique 毛絨睡衣套裝",
                    handle: "gelato-fluffy-pajama",
                    description: "日本 Gelato Pique 超人氣毛絨睡衣套裝，含上衣與長褲。柔軟保暖，居家必備。",
                    subtitle: "M / 淺粉色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [sleepwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1631947430066-48c30d57b943?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Gelato Pique",
                        condition: "like-new",
                        size: "M",
                        color: "淺粉色",
                        originalPrice: 2800,
                        isFeatured: true,
                        providerInfo: {
                            height: 162,
                            weight: 50,
                            bust: 82,
                            waist: 62,
                            hip: 88,
                        },
                    },
                    options: [{ title: "Size", values: ["M"] }],
                    variants: [
                        {
                            title: "M",
                            sku: "GELATO-FLUFFY-M",
                            options: { Size: "M" },
                            prices: [{ amount: 1280, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Peter Alexander 緞面睡裙",
                    handle: "pa-satin-nightgown",
                    description: "澳洲 Peter Alexander 緞面睡裙，光滑舒適，典雅設計。吊帶款式，適合夏季穿著。",
                    subtitle: "S / 香檳金",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [sleepwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1564252806-a0c16d6c7121?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1564252806-a0c16d6c7121?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Peter Alexander",
                        condition: "good",
                        size: "S",
                        color: "香檳金",
                        originalPrice: 1500,
                        isFeatured: false,
                        defects: "下擺有極輕微的線頭",
                        providerInfo: {
                            height: 158,
                            weight: 46,
                            bust: 78,
                            waist: 58,
                            hip: 84,
                        },
                    },
                    options: [{ title: "Size", values: ["S"] }],
                    variants: [
                        {
                            title: "S",
                            sku: "PA-SATIN-S",
                            options: { Size: "S" },
                            prices: [{ amount: 680, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
                {
                    title: "Oysho 棉質家居服套裝",
                    handle: "oysho-cotton-homewear",
                    description: "西班牙 Oysho 舒適棉質家居服，含短袖上衣與短褲。簡約設計，居家外出皆宜。",
                    subtitle: "L / 灰藍色",
                    status: ProductStatus.PUBLISHED,
                    shipping_profile_id: shippingProfile.id,
                    category_ids: [sleepwearCategory.id],
                    thumbnail: "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=800&fit=crop",
                    images: [
                        { url: "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=800&fit=crop" },
                    ],
                    metadata: {
                        brand: "Oysho",
                        condition: "like-new",
                        size: "L",
                        color: "灰藍色",
                        originalPrice: 980,
                        isFeatured: false,
                        providerInfo: {
                            height: 170,
                            weight: 56,
                            bust: 88,
                            waist: 68,
                            hip: 92,
                        },
                    },
                    options: [{ title: "Size", values: ["L"] }],
                    variants: [
                        {
                            title: "L",
                            sku: "OYSHO-COTTON-L",
                            options: { Size: "L" },
                            prices: [{ amount: 480, currency_code: "twd" }],
                            manage_inventory: false,
                        },
                    ],
                    sales_channels: [{ id: defaultSalesChannel.id }],
                },
            ],
        },
    });

    logger.info("✅ 內衣商城示範資料建立完成！");
    logger.info("已建立 4 個分類：內衣、內褲、套裝、睡衣");
    logger.info("已建立 12 件示範商品（每分類 3 件）");
}
