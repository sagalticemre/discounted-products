
import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import UserAgent from 'user-agents';
import fs from 'fs';

puppeteer.use(StealthPlugin());

async function sophisticatedScrape() {
    console.log('🕵️ Sophisticated Scraper Başlatılıyor...');

    // Force Firefox User Agent
    const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/115.0';
    console.log(`🎭 User-Agent: ${userAgent}`);

    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new', // Try new headless again
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-features=IsolateOrigins,site-per-process', // Sometimes bypasses rendering issues
                '--disable-blink-features=AutomationControlled',
                '--window-size=1920,1080',
            ],
            ignoreHTTPSErrors: true
        });

        const page = await browser.newPage();

        // 1. Evasion: Randomize Viewport & User Agent
        await page.setUserAgent(userAgent);
        await page.setViewport({
            width: 1920 + Math.floor(Math.random() * 100),
            height: 1080 + Math.floor(Math.random() * 100),
            deviceScaleFactor: 1,
            hasTouch: false,
            isLandscape: false,
            isMobile: false,
        });

        // 2. Evasion: Pass WebDriver check
        await page.evaluateOnNewDocument(() => {
            Object.defineProperty(navigator, 'webdriver', {
                get: () => false,
            });
        });

        // 3. Evasion: Add language headers
        await page.setExtraHTTPHeaders({
            'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7',
        });

        console.log('🚶 Sayfaya gidiliyor (Navigasyon)...');

        // Go to a neutral page first? No, let's try direct but slow
        const targetUrl = 'https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller';

        // Use a longer timeout
        const response = await page.goto(targetUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 90000
        });

        console.log(`📡 Status: ${response.status()}`);

        // 4. Evasion: Human-like behavior if loaded
        if (response.status() === 200 || response.status() === 304) {
            console.log('🖱️ İnsan taklidi yapılıyor...');

            // Random mouse movements
            await page.mouse.move(100, 100);
            await page.mouse.move(200, 200, { steps: 10 });
            await page.mouse.move(500, 300, { steps: 20 });

            // Random scrolling
            await page.evaluate(async () => {
                await new Promise((resolve) => {
                    let totalHeight = 0;
                    const distance = 100;
                    const timer = setInterval(() => {
                        const scrollHeight = document.body.scrollHeight;
                        window.scrollBy(0, distance);
                        totalHeight += distance;

                        if (totalHeight >= 2000) { // Scroll a bit
                            clearInterval(timer);
                            resolve();
                        }
                    }, 200 + Math.random() * 100); // Random interval
                });
            });

            await new Promise(r => setTimeout(r, 3000)); // Wait naturally
        }

        // 5. Scrape
        console.log('⛏️ Veri çekiliyor...');
        const products = await page.evaluate(() => {
            const items = [];
            const cards = document.querySelectorAll('li.product-item-grid, .product-listing-item');

            cards.forEach(card => {
                try {
                    const name = card.querySelector('.item-name, h3')?.innerText.trim();
                    if (!name) return;

                    let currentPrice = card.querySelector('.item-price')?.innerText.replace('TL', '').trim() || '0';
                    let originalPrice = card.querySelector('.price-old')?.innerText.replace('TL', '').trim() || currentPrice;

                    const imgEl = card.querySelector('img');
                    let image = imgEl ? (imgEl.getAttribute('data-src') || imgEl.src) : '';
                    if (image && !image.startsWith('http')) image = 'https://reimg-carrefoursa.mncdn.com' + image;

                    let discountPercent = 0;
                    // Calc discount
                    if (currentPrice !== '0' && originalPrice !== '0' && currentPrice !== originalPrice) {
                        const p1 = parseFloat(originalPrice.replace(',', '.'));
                        const p2 = parseFloat(currentPrice.replace(',', '.'));
                        if (p1 > p2) {
                            discountPercent = Math.round(((p1 - p2) / p1) * 100);
                        }
                    }

                    if (currentPrice !== '0') {
                        items.push({
                            name,
                            category: 'Diğer',
                            discountPercent,
                            originalPrice,
                            currentPrice,
                            image,
                            source: 'CarrefourSA'
                        });
                    }
                } catch (e) { }
            });
            return items;
        });

        console.log(`✅ ${products.length} ürün bulundu!`);

        if (products.length > 0) {
            fs.writeFileSync('carrefoursa_products.json', JSON.stringify(products, null, 4));
            console.log('💾 Veriler kaydedildi.');
        } else {
            console.log('⚠️ Boş veri. Muhtemelen bloklandık veya sayfa yapısı farklı.');
        }

    } catch (error) {
        console.error('❌ Hata:', error.message);
    } finally {
        if (browser) await browser.close();
    }
}

sophisticatedScrape();
