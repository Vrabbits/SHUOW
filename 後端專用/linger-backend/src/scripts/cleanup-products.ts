import { ExecArgs } from "@medusajs/framework/types";
import {
    ContainerRegistrationKeys,
    Modules,
} from "@medusajs/framework/utils";

/**
 * 清理腳本：刪除所有商品和分類
 * 執行方式：npx medusa exec ./src/scripts/cleanup-products.ts
 */
export default async function cleanupProducts({ container }: ExecArgs) {
    const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
    const productModuleService = container.resolve(Modules.PRODUCT);

    logger.info("開始清理商品資料...");

    try {
        // 1. 取得所有商品
        const products = await productModuleService.listProducts({}, { take: 1000 });
        logger.info(`找到 ${products.length} 件商品`);

        // 2. 刪除所有商品
        if (products.length > 0) {
            const productIds = products.map((p) => p.id);
            await productModuleService.deleteProducts(productIds);
            logger.info(`已刪除 ${products.length} 件商品`);
        }

        // 3. 取得所有分類
        const categories = await productModuleService.listProductCategories({}, { take: 100 });
        logger.info(`找到 ${categories.length} 個分類`);

        // 4. 刪除所有分類
        if (categories.length > 0) {
            const categoryIds = categories.map((c) => c.id);
            await productModuleService.deleteProductCategories(categoryIds);
            logger.info(`已刪除 ${categories.length} 個分類`);
        }

        logger.info("✅ 資料清理完成！");
    } catch (error) {
        logger.error("清理過程發生錯誤:", error);
    }
}
