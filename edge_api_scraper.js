import { chromium } from 'playwright';
import fs from 'fs';

async function scrapeViaAPI() {
    console.log('🌐 CarrefourSA API Scraper (Edge/Chromium) başlatılıyor...');

    // Launch with Edge-like settings
    const browser = await chromium.launch({
        headless: true,
        channel: 'msedge' // Use Microsoft Edge if installed
    });

    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();

    // First establish session by visiting homepage
    console.log('🍪 Oturum alınıyor...');
    await page.goto('https://www.carrefoursa.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    await page.waitForTimeout(3000);

    // Try API call from within page context
    console.log('📡 API çağrısı deneniyor...');

    let allProducts = [];
    let currentPage = 0;
    let hasMore = true;

    while (hasMore) {
        console.log(`📄 Sayfa ${currentPage + 1}...`);

        const result = await page.evaluate(async (pageNum) => {
            try {
                // Try the OCC API with pagination
                const url = `/occ/v2/carrefoursa/products/search?query=%3AbestSeller&pageSize=100&currentPage=${pageNum}&fields=FULL&lang=tr&curr=TRY`;

                const res = await fetch(url, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json, text/plain, */*',
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include'
                });

                if (!res.ok) {
                    return { success: false, status: res.status };
                }

                const data = await res.json();
                return {
                    success: true,
                    products: data.products || [],
                    pagination: data.pagination
                };
            } catch (e) {
                return { success: false, error: e.message };
            }
        }, currentPage);

        if (result.success && result.products.length > 0) {
            console.log(`   ✅ ${result.products.length} ürün bulundu.`);
            allProducts = allProducts.concat(result.products);

            // Check if there are more pages
            if (result.pagination) {
                const totalPages = result.pagination.totalPages || 1;
                console.log(`   📊 Toplam ${totalPages} sayfa var.`);
                currentPage++;
                hasMore = currentPage < totalPages;
            } else {
                hasMore = false;
            }
        } else {
            console.log(`   ❌ Sayfa ${currentPage + 1} başarısız:`, result.status || result.error);
            hasMore = false;
        }
    }

    await browser.close();

    if (allProducts.length > 0) {
        // Transform to our format
        const products = allProducts.map(p => {
            const price = p.price?.value || 0;
            const name = p.name || '';
            const image = p.images?.find(i => i.format === 'product')?.url || p.images?.[0]?.url || '';
            const fullImage = image.startsWith('http') ? image : `https://reimg-carrefoursa.mncdn.com${image}`;

            // Check for promotions/discounts
            let discountPercent = 0;
            let originalPrice = price;

            if (p.potentialPromotions && p.potentialPromotions.length > 0) {
                discountPercent = 10; // Mark as discounted
            }

            return {
                name,
                category: 'Diğer',
                discountPercent,
                originalPrice: originalPrice.toFixed(2).replace('.', ','),
                currentPrice: price.toFixed(2).replace('.', ','),
                image: fullImage,
                source: 'CarrefourSA'
            };
        });

        const unique = [...new Map(products.map(p => [p.name, p])).values()];
        console.log(`\n🎉 Toplam ${unique.length} benzersiz ürün!`);
        fs.writeFileSync('carrefoursa_products.json', JSON.stringify(unique, null, 4));
        console.log('💾 Kaydedildi!');
    } else {
        console.log('\n⚠️ Hiç ürün bulunamadı.');
    }
}

scrapeViaAPI().catch(console.error);
