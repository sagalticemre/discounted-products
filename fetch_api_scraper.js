import { firefox } from 'playwright';
import fs from 'fs';

async function scrapeViaFetch() {
    console.log('🦊 CarrefourSA Fetch-based API Scraper başlatılıyor...');

    const browser = await firefox.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();

    // Go to product listing page first to establish full context
    console.log('🍪 Sayfa yükleniyor ve oturum alınıyor...');
    await page.goto('https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller', {
        waitUntil: 'networkidle',
        timeout: 60000
    });

    console.log('📡 API fetch deneniyor...');

    // Try to fetch API from within page context
    const result = await page.evaluate(async () => {
        const apiEndpoints = [
            '/occ/v2/carrefoursa/products/search?query=%3AbestSeller&pageSize=100&currentPage=0&fields=FULL',
            '/occ/v2/carrefoursa/categories/9576/products?pageSize=100&currentPage=0',
        ];

        for (const endpoint of apiEndpoints) {
            try {
                const res = await fetch(endpoint, {
                    headers: {
                        'Accept': 'application/json',
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data.products) {
                        return { success: true, endpoint, data };
                    }
                }
            } catch (e) {
                console.log('Fetch error:', e);
            }
        }
        return { success: false };
    });

    if (result.success) {
        console.log(`✅ API başarılı: ${result.endpoint}`);
        console.log(`📦 ${result.data.products.length} ürün bulundu.`);

        const totalPages = result.data.pagination?.totalPages || 1;
        console.log(`📄 Toplam ${totalPages} sayfa.`);

        let allProducts = result.data.products;

        // Fetch remaining pages
        for (let p = 1; p < totalPages && p < 30; p++) {
            console.log(`📄 Sayfa ${p + 1}/${totalPages}...`);
            const pageEndpoint = result.endpoint.replace('currentPage=0', `currentPage=${p}`);

            const pageResult = await page.evaluate(async (url) => {
                try {
                    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
                    if (res.ok) return await res.json();
                } catch (e) { }
                return null;
            }, pageEndpoint);

            if (pageResult && pageResult.products) {
                allProducts = allProducts.concat(pageResult.products);
            }
        }

        await browser.close();

        // Transform products
        const products = allProducts.map(p => {
            const price = p.price?.value || 0;
            const name = p.name || '';
            const image = p.images?.find(i => i.format === 'product')?.url || p.images?.[0]?.url || '';
            const fullImage = image.startsWith('http') ? image : `https://reimg-carrefoursa.mncdn.com${image}`;

            return {
                name,
                category: 'Diğer',
                discountPercent: 0,
                originalPrice: price.toFixed(2).replace('.', ','),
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
        console.log('❌ API fetch başarısız.');
        await browser.close();
    }
}

scrapeViaFetch();
