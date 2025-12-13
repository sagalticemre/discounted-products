import { firefox } from 'playwright';
import fs from 'fs';

async function scrapeViaAPI() {
    console.log('🦊 CarrefourSA API Scraper (Firefox Context) başlatılıyor...');

    const browser = await firefox.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();

    // First, go to the main page to get cookies/session
    console.log('🍪 Oturum alınıyor...');
    await page.goto('https://www.carrefoursa.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    await page.waitForTimeout(2000);

    // Try Hybris OCC API pattern
    // Common patterns: /occ/v2/{site}/products/search
    const apiUrls = [
        'https://www.carrefoursa.com/occ/v2/carrefoursa/products/search?query=%3AbestSeller&pageSize=100&currentPage=0',
        'https://www.carrefoursa.com/api/v2/products/search?q=%3AbestSeller&pageSize=100&page=0',
        'https://www.carrefoursa.com/search/products?q=%3AbestSeller&pageSize=100',
    ];

    let allProducts = [];
    let successfulApi = null;

    for (const apiUrl of apiUrls) {
        console.log(`\n🔗 Deneniyor: ${apiUrl.substring(0, 80)}...`);

        try {
            const response = await page.goto(apiUrl, {
                waitUntil: 'domcontentloaded',
                timeout: 30000
            });

            if (response.status() === 200) {
                const contentType = response.headers()['content-type'] || '';
                if (contentType.includes('json')) {
                    const data = await page.evaluate(() => {
                        try {
                            return JSON.parse(document.body.innerText);
                        } catch (e) {
                            return null;
                        }
                    });

                    if (data && data.products) {
                        console.log(`✅ API Bulundu! ${data.products.length} ürün.`);
                        successfulApi = apiUrl;

                        // Get pagination info
                        const totalPages = data.pagination?.totalPages || 1;
                        console.log(`📄 Toplam ${totalPages} sayfa.`);

                        // Collect first page
                        allProducts = allProducts.concat(data.products);

                        // Get remaining pages
                        for (let p = 1; p < totalPages && p < 20; p++) {
                            const pageUrl = apiUrl.replace('currentPage=0', `currentPage=${p}`).replace('page=0', `page=${p}`);
                            console.log(`📄 Sayfa ${p + 1}/${totalPages} alınıyor...`);

                            await page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
                            const pageData = await page.evaluate(() => {
                                try { return JSON.parse(document.body.innerText); } catch (e) { return null; }
                            });

                            if (pageData && pageData.products) {
                                allProducts = allProducts.concat(pageData.products);
                            }
                        }
                        break;
                    }
                }
            } else {
                console.log(`❌ Status: ${response.status()}`);
            }
        } catch (error) {
            console.log(`❌ Hata: ${error.message}`);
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

            return {
                name,
                category: 'Diğer',
                discountPercent: 0, // API might not have explicit discount
                originalPrice: price.toFixed(2).replace('.', ','),
                currentPrice: price.toFixed(2).replace('.', ','),
                image: fullImage,
                source: 'CarrefourSA'
            };
        });

        // Remove duplicates
        const unique = [...new Map(products.map(p => [p.name, p])).values()];

        console.log(`\n🎉 Toplam ${unique.length} benzersiz ürün!`);
        fs.writeFileSync('carrefoursa_products.json', JSON.stringify(unique, null, 4));
        console.log('💾 Kaydedildi!');
    } else {
        console.log('\n⚠️ API bulunamadı veya ürün yok.');
    }
}

scrapeViaAPI();
