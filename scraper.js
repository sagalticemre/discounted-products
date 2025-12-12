import puppeteer from 'puppeteer';
import fs from 'fs';

async function scrapeA101() {
    console.log('🚀 A101 Haftanın Yıldızları scraper başlatılıyor...');

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Real browser user agent
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

    console.log('📄 Sayfa yükleniyor...');
    await page.goto('https://www.a101.com.tr/kapida/haftanin-yildizlari', {
        waitUntil: 'networkidle2',
        timeout: 60000
    });

    // Wait for products to load
    await page.waitForSelector('[data-product-id]', { timeout: 30000 });

    console.log('📜 Tüm ürünleri yüklemek için scroll yapılıyor...');

    // Scroll to load all products
    let previousHeight = 0;
    let currentHeight = await page.evaluate(() => document.body.scrollHeight);

    while (previousHeight < currentHeight) {
        previousHeight = currentHeight;
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await new Promise(r => setTimeout(r, 1000));
        currentHeight = await page.evaluate(() => document.body.scrollHeight);
    }

    // Wait a bit more for lazy loaded content
    await new Promise(r => setTimeout(r, 2000));

    console.log('🔍 Ürünler çıkarılıyor...');

    // Extract products
    const products = await page.evaluate(() => {
        const items = [];
        document.querySelectorAll('[data-product-id]').forEach(el => {
            const nameEl = el.querySelector('.line-clamp-3');
            const discountEl = el.querySelector('[class*="bg-promotion"] .text-xs');
            const originalPriceEl = el.querySelector('.line-through');
            const currentPriceEl = el.querySelector('[class*="EA242A"]');
            const imgEl = el.querySelector('img[alt]:not([alt*="Hafta"])');

            if (nameEl && currentPriceEl) {
                items.push({
                    name: nameEl.textContent.trim(),
                    discountPercent: parseInt((discountEl?.textContent || '0').replace(/[^0-9]/g, '')),
                    originalPrice: (originalPriceEl?.textContent || '').replace('₺', '').trim(),
                    currentPrice: currentPriceEl.textContent.replace('₺', '').trim(),
                    image: (imgEl?.src || '').replace('_240x240', '_550x550')
                });
            }
        });
        return items;
    });

    await browser.close();

    console.log(`✅ ${products.length} ürün bulundu!`);

    // Save to file
    const output = `// A101 Haftanın Yıldızları - ${new Date().toLocaleString('tr-TR')}
// Otomatik olarak çekildi

a101Products = ${JSON.stringify(products, null, 4)};
`;

    fs.writeFileSync('products-data.js', output);
    console.log('💾 Ürünler products-data.js dosyasına kaydedildi!');

    // Also update app.js
    let appJs = fs.readFileSync('app.js', 'utf8');
    const startMarker = 'a101Products = [';
    const endMarker = '];';

    const startIdx = appJs.indexOf(startMarker);
    if (startIdx !== -1) {
        // Find the matching closing bracket
        let depth = 0;
        let endIdx = -1;
        for (let i = startIdx + startMarker.length - 1; i < appJs.length; i++) {
            if (appJs[i] === '[') depth++;
            if (appJs[i] === ']') {
                depth--;
                if (depth === 0) {
                    endIdx = i + 1;
                    break;
                }
            }
        }

        if (endIdx !== -1) {
            const newContent = `a101Products = ${JSON.stringify(products, null, 4)};`;
            appJs = appJs.substring(0, startIdx) + newContent + appJs.substring(endIdx + 1);
            fs.writeFileSync('app.js', appJs);
            console.log('🎉 app.js güncellendi! Sayfayı yenileyin: http://localhost:8080');
        }
    }

    return products;
}

scrapeA101().catch(console.error);
