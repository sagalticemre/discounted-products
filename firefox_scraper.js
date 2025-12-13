import { firefox } from 'playwright';
import fs from 'fs';

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function scrapePage(pageNum) {
    console.log(`📄 Sayfa ${pageNum + 1}/10...`);

    const browser = await firefox.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    try {
        const page = await context.newPage();
        const baseUrl = 'https://www.carrefoursa.com/firsatlar/c/9002?q=%3AbestSeller';
        const url = pageNum === 0 ? baseUrl : `${baseUrl}&page=${pageNum}`;

        const response = await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        if (response.status() !== 200) {
            console.log(`   ⚠️ Status: ${response.status()}`);
            await browser.close();
            return [];
        }

        await delay(2000);

        // Sayfayı aşağı kaydır
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await delay(1000);
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await delay(1000);

        // dataLayerItemData div'lerinden verileri çek
        const products = await page.evaluate(() => {
            const items = [];
            document.querySelectorAll('.dataLayerItemData').forEach(el => {
                try {
                    const name = el.dataset.item_name;
                    if (!name) return;

                    const currentPrice = parseFloat(el.dataset.price) || 0;
                    const originalPrice = parseFloat(el.dataset.first_price) || currentPrice;
                    const discount = parseFloat(el.dataset.discount) || 0;
                    const image = el.dataset.imageurl || '';
                    const category = el.dataset.item_category || 'Diğer'; // Üst kategori

                    if (discount > 0 || originalPrice > currentPrice) {
                        let discountPercent = 0;
                        if (originalPrice > currentPrice) {
                            discountPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
                        }

                        items.push({
                            name,
                            category,
                            discountPercent,
                            originalPrice: originalPrice.toFixed(2).replace('.', ',') + ' TL',
                            currentPrice: currentPrice.toFixed(2).replace('.', ',') + ' TL',
                            image,
                            source: 'CarrefourSA'
                        });
                    }
                } catch (e) { }
            });
            return items;
        });

        console.log(`   ✅ ${products.length} indirimli ürün.`);
        await browser.close();
        return products;

    } catch (error) {
        console.log(`   ❌ Hata: ${error.message}`);
        await browser.close();
        return [];
    }
}

async function main() {
    console.log('🦊 CarrefourSA Fırsatlar Scraper başlatılıyor...');
    console.log('📂 10 sayfa taranacak (her sayfa için yeni oturum).\n');

    let allProducts = [];
    const MAX_PAGES = 10;

    for (let pageNum = 0; pageNum < MAX_PAGES; pageNum++) {
        // Her sayfadan önce bekleme (ilk sayfa hariç)
        if (pageNum > 0) {
            const waitTime = 10000 + Math.random() * 10000;
            console.log(`⏳ ${Math.round(waitTime / 1000)}s bekleniyor...`);
            await delay(waitTime);
        }

        const products = await scrapePage(pageNum);
        allProducts = allProducts.concat(products);

        // Her 5 sayfada bir kaydet
        if ((pageNum + 1) % 5 === 0) {
            const unique = [...new Map(allProducts.map(p => [p.name, p])).values()];
            fs.writeFileSync('carrefoursa_products.json', JSON.stringify(unique, null, 4));
            console.log(`💾 Ara kayıt: ${unique.length} ürün.`);
        }
    }

    const unique = [...new Map(allProducts.map(p => [p.name, p])).values()];
    console.log(`\n🎉 Toplam ${unique.length} benzersiz indirimli ürün!`);

    if (unique.length > 0) {
        fs.writeFileSync('carrefoursa_products.json', JSON.stringify(unique, null, 4));
        console.log('💾 Kaydedildi!');
    }
}

main().catch(console.error);
