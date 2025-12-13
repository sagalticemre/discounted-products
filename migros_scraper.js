import { firefox } from 'playwright';
import fs from 'fs';

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function scrapePage(pageNum) {
    console.log(`📄 Sayfa ${pageNum}...`);

    const browser = await firefox.launch({ headless: false });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    try {
        const page = await context.newPage();
        const url = `https://www.migros.com.tr/bu-firsat-kacmaz-l-63?sayfa=${pageNum}&sirala=one-cikanlar`;

        const response = await page.goto(url, {
            waitUntil: 'networkidle',
            timeout: 60000
        });

        if (response.status() !== 200) {
            console.log(`   ⚠️ Status: ${response.status()}`);
            await browser.close();
            return [];
        }

        await delay(4000);

        // Yavaşça kaydır
        for (let i = 0; i < 15; i++) {
            await page.evaluate(() => window.scrollBy(0, 200));
            await delay(400);
        }
        await delay(3000);

        // Ürün verilerini çek
        const products = await page.evaluate(() => {
            const items = [];

            // img.product-image bul
            const images = document.querySelectorAll('img.product-image');

            images.forEach(img => {
                try {
                    // Resim URL
                    let image = img.src || '';
                    if (!image || image.includes('data:image')) return;

                    // Ürün adı - alt attribute'dan
                    const name = img.alt?.trim();
                    if (!name) return;

                    // 3 seviye parent'a git (product card muhtemelen burada)
                    let card = img.parentElement?.parentElement?.parentElement?.parentElement;
                    if (!card) return;

                    const cardText = card.innerText || '';

                    // Sadece bu kartın textinden ilk fiyat çiftini al
                    let originalPrice = '';
                    let currentPrice = '';

                    // "Money ile" formatı
                    const moneyMatch = cardText.match(/(\d+[,\.]\d+)\s*TL\s*Money ile\s*(\d+[,\.]\d+)\s*TL/);
                    if (moneyMatch) {
                        originalPrice = moneyMatch[1];
                        currentPrice = moneyMatch[2];
                    } else {
                        // Tek fiyat
                        const singleMatch = cardText.match(/(\d+[,\.]\d+)\s*TL/);
                        if (singleMatch) {
                            currentPrice = singleMatch[1];
                            originalPrice = currentPrice;
                        }
                    }

                    if (!currentPrice) return;
                    if (!originalPrice) originalPrice = currentPrice;

                    // İndirim hesapla
                    let discountPercent = 0;
                    const p1 = parseFloat(originalPrice.replace('.', '').replace(',', '.'));
                    const p2 = parseFloat(currentPrice.replace('.', '').replace(',', '.'));
                    if (p1 > p2 && p1 > 0) {
                        discountPercent = Math.round(((p1 - p2) / p1) * 100);
                    }

                    items.push({
                        name,
                        category: 'İndirimli Ürünler',
                        discountPercent,
                        originalPrice: originalPrice + ' TL',
                        currentPrice: currentPrice + ' TL',
                        image,
                        source: 'Migros'
                    });
                } catch (e) { }
            });

            return items;
        });

        console.log(`   ✅ ${products.length} ürün.`);

        await browser.close();
        return products;

    } catch (error) {
        console.log(`   ❌ Hata: ${error.message}`);
        await browser.close();
        return [];
    }
}

async function main() {
    console.log('🟠 Migros Bu Fırsat Kaçmaz Scraper başlatılıyor...\n');

    let allProducts = [];
    let pageNum = 1;

    while (true) {
        if (pageNum > 1) {
            const waitTime = 5000 + Math.random() * 5000;
            console.log(`⏳ ${Math.round(waitTime / 1000)}s bekleniyor...`);
            await delay(waitTime);
        }

        const products = await scrapePage(pageNum);

        if (products.length === 0) {
            console.log(`\n⛔ Sayfa ${pageNum} boş, durduruluyor.`);
            break;
        }

        allProducts = allProducts.concat(products);

        const unique = [...new Map(allProducts.map(p => [p.name, p])).values()];
        fs.writeFileSync('migros_products.json', JSON.stringify(unique, null, 4));
        console.log(`💾 Kayıt: ${unique.length} ürün.\n`);

        pageNum++;
    }

    const unique = [...new Map(allProducts.map(p => [p.name, p])).values()];
    console.log(`\n🎉 Toplam ${unique.length} benzersiz ürün!`);
}

main().catch(console.error);
