
import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs';

puppeteer.use(StealthPlugin());

async function scrapeCarrefourSA() {
    console.log('🚀 CarrefourSA Scraper (Cookie Injection Modu) başlatılıyor...');

    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new', // Try new headless again with stealth
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--window-size=1920,1080',
            ],
            ignoreHTTPSErrors: true
        });

        const page = await browser.newPage();

        // 1. Set Exact User Agent from User
        await page.setUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0");
        await page.setViewport({ width: 1920, height: 1080 });

        // 2. Inject Cookies
        console.log('🍪 Çerezler enjekte ediliyor...');
        const cookieString = 'f5_cspm=1234; isCookiesApproved=false; _gtm_group=web2app_ILK300; _p2s_uvi=3517c4cd.1991020070225363.1765634535162; _hjSession_604470=eyJpZCI6IjEwNDViYjVlLTA1ZTUtNGU4MC1iYTAwLWIxMTJjNTY5YzAyYyIsImMiOjE3NjU2MzQ1MzU2MzQsInMiOjAsInIiOjAsInNiIjowLCJzciI6MCwic2UiOjAsImZzIjoxLCJzcCI6MH0=; device_id=4c8220cb-632a-4978-b8d2-e264a7bd4b14; _tt_enable_cookie=1; _ttp=01KCC09WW7VXZ79FWW22SG7T9Q_.tt.1; _hjSessionUser_604470=eyJpZCI6Ijk3ZTM0NzJhLWMxNGMtNTNiNC1hYzM2LTdhMThhMGM3YTNkNyIsImNyZWF0ZWQiOjE3NjU2MzQ1MzU2MzQsImV4aXN0aW5nIjp0cnVlfQ==; cookiespool_consent={"tenantId":"14b06abe-58fc-47cc-825d-952cb6bc9843","siteId":"19c58801-df82-4023-a4b7-375cf0763363","userId":"90c25340-3e6d-421f-b485-cd3c8d38225f","choices":{"performance":false,"marketing":false,"functional":false}}; JSESSIONID=605E9FE6D92D034D7C3EC809B471550B; anonymous-consents=%5B%5D; cookie-notification=NOT_ACCEPTED; _fbp=fb.1.1765637024589.178609965238865738; _ga=GA1.1.879143052.1765637026; _ga_KGMZ3J3737=GS2.1.s1765637024$o1$g0$t1765637024$j60$l0$h0; ttcsid=1765634536625::LZSxlHM5dd2M8T3A-MZ3.1.1765637417298.0; ttcsid_CGA7PD3C77UA5T1VG6CG=1765637045976::uTIr6NqFE5kllrsK4xwe.1.1765637417299.0; ttcsid_D29JDABC77U9TM7VT8CG=1765637045976::m4HBQFuKyJxHXrK5OUvv.1.1765637417299.0; f5avraaaaaaaaaaaaaaaa_session_=EKHNKHKBHBHCAMEKDGNGKLDGAOCKOCNCCJHEINNAEMJIJJBHDEOHNLINDKNMDEDODPEDBNGIPOGHMAFFAFMAFBBFGHMLILDPIPAAMNBBKKJDELJDBOBPKJMOEJKIONAF; cf_clearance=4WS9UyWTKHcakVXZczVlgbO4zLJ6lGq5KRtvYPOlcew-1765637819-1.2.1.1-h1kj91eVuaxPhTIlGUMaiyxjVY6RKG2r0t3GqSXksyYpiTpsE6eX7w8RvJJtUiW0BmFTKydVp9JCZyd4o2xs5rqiYPOXgVD.a1vHCDaZNNxKKc4lg23ryRYIRbHPMZ1BtrgfbIIsuMRNGCRInPYpRrDpHJupKlNMzFDuzcaMARSLN3kSL89iYr94c8qyMOZH0dq2ZjYmJsub7wnZd5kyX5yNZb6NISDDPCOv07cQotg; f5avr0714082636aaaaaaaaaaaaaaaa_cspm_=IMHJJFIHKBKOHAIFAJGOOJIKFKGAGMJKIILIPIMDOJDJOMEIDCEDLPODJBMKAOOCNLKCAMJPLNNAICFLJEIAOJDKBBLPEFJHIAMOKFBHGGAECFNMCFJDLCEPLPLMOJPI; ff=!Vzuj49kpILxp1ititYT0qknZpBg6VO559KtNPVczoSfFYtjvECB9lB86tw9dIHu3+HIC8woNlQXYCg==';

        const cookies = cookieString.split(';').map(c => {
            const [name, ...v] = c.trim().split('=');
            return {
                name: name,
                value: v.join('='),
                domain: '.carrefoursa.com',
                path: '/'
            };
        });

        await page.setCookie(...cookies);

        console.log('🌍 API Erişimi Deneniyor...');

        // 3. Navigate directly to API or search page
        // Try simple page first to see if it loads
        const targetUrl = 'https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller';

        await page.goto(targetUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        // 4. Scrape logic
        console.log('⛏️ Veriler toplanıyor...');

        const products = await page.evaluate(() => {
            const items = [];
            const cards = document.querySelectorAll('li.product-item-grid, .product-listing-item');

            cards.forEach(card => {
                try {
                    const nameEl = card.querySelector('.item-name, h3');
                    const name = nameEl ? nameEl.innerText.trim() : '';

                    if (!name) return;

                    const imgEl = card.querySelector('img');
                    let image = imgEl ? (imgEl.getAttribute('data-src') || imgEl.src) : '';
                    if (image && !image.startsWith('http')) image = 'https://reimg-carrefoursa.mncdn.com' + image;

                    // New logic for price parsing
                    let currentPrice = '0';
                    let originalPrice = '0';
                    let discountPercent = 0;

                    const currentPriceEl = card.querySelector('.item-price');
                    if (currentPriceEl) currentPrice = currentPriceEl.innerText.replace('TL', '').trim();

                    const oldPriceEl = card.querySelector('.price-old');
                    if (oldPriceEl) originalPrice = oldPriceEl.innerText.replace('TL', '').trim();
                    else originalPrice = currentPrice;

                    // Check for CarrefourSA Card discount
                    // Usually indicated by .dis-text or specific styling
                    const isDiscounted = card.querySelector('.price-dis') || card.innerText.includes('CarrefourSA Kart');

                    if (isDiscounted && currentPrice !== originalPrice) {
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
            console.log('💾 Veriler başarıyla kaydedildi.');
        } else {
            console.log('⚠️ Ürün bulunamadı, ancak sayfa erişimi başarılı olmuş olabilir (veya yine bloklandık).');
            // If empty, standard logic handles sample data in transform or we just show nothing new.
        }

    } catch (error) {
        console.error('❌ Hata:', error);
    } finally {
        if (browser) await browser.close();
    }
}

scrapeCarrefourSA();
