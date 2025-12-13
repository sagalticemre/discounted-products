import { firefox } from 'playwright';
import fs from 'fs';

async function interceptAndDiscover() {
    console.log('🔍 Network Traffic Interceptor başlatılıyor...');

    const browser = await firefox.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();

    const apiCalls = [];

    // Intercept ALL responses
    page.on('response', async (response) => {
        const url = response.url();
        const contentType = response.headers()['content-type'] || '';

        // Log JSON responses
        if (contentType.includes('json')) {
            try {
                const body = await response.json();
                console.log(`📡 JSON: ${url.substring(0, 100)}`);
                apiCalls.push({ url, status: response.status(), body });
            } catch (e) { }
        }
    });

    console.log('🌍 Sayfa yükleniyor...');
    await page.goto('https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller', {
        waitUntil: 'networkidle',
        timeout: 90000
    });

    // Scroll to trigger more loads
    console.log('📜 Scroll yapılıyor...');
    for (let i = 0; i < 5; i++) {
        await page.evaluate(() => window.scrollBy(0, 1000));
        await page.waitForTimeout(1000);
    }

    await page.waitForTimeout(3000);
    await browser.close();

    console.log(`\n✅ ${apiCalls.length} JSON yanıt yakalandı.`);

    // Find product-related API
    const productApis = apiCalls.filter(a =>
        a.body?.products ||
        a.body?.results ||
        (Array.isArray(a.body) && a.body.length > 0 && a.body[0]?.name)
    );

    if (productApis.length > 0) {
        console.log(`\n🎯 ${productApis.length} ürün API'si bulundu:`);
        productApis.forEach((api, i) => {
            console.log(`${i + 1}. ${api.url}`);
            console.log(`   Status: ${api.status}`);
            console.log(`   Products: ${api.body?.products?.length || api.body?.results?.length || api.body?.length || 0}`);
        });

        // Save for analysis
        fs.writeFileSync('discovered_apis.json', JSON.stringify(productApis, null, 2));
        console.log('\n💾 discovered_apis.json dosyasına kaydedildi.');
    } else {
        console.log('\n⚠️ Ürün API\'si bulunamadı.');
        // Save all for debugging
        fs.writeFileSync('all_json_responses.json', JSON.stringify(apiCalls.map(a => ({ url: a.url, status: a.status })), null, 2));
        console.log('💾 Tüm JSON yanıtları all_json_responses.json dosyasına kaydedildi.');
    }
}

interceptAndDiscover().catch(console.error);
