import { firefox } from 'playwright';
import fs from 'fs';

async function analyzeHTML() {
    console.log('🔍 Migros HTML analizi...');

    const browser = await firefox.launch({ headless: false });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();
    await page.goto('https://www.migros.com.tr/bu-firsat-kacmaz-l-63?sayfa=1&sirala=one-cikanlar', {
        waitUntil: 'networkidle',
        timeout: 60000
    });

    // Bekle ve kaydır
    await new Promise(r => setTimeout(r, 5000));
    for (let i = 0; i < 10; i++) {
        await page.evaluate(() => window.scrollBy(0, 300));
        await new Promise(r => setTimeout(r, 500));
    }
    await new Promise(r => setTimeout(r, 3000));

    // HTML dump al
    const html = await page.content();
    fs.writeFileSync('migros_dump.html', html);
    console.log('📄 HTML kaydedildi: migros_dump.html');

    // Ürün linklerini detaylı analiz et
    const analysis = await page.evaluate(() => {
        const results = [];
        const links = document.querySelectorAll('a.product-link');

        links.slice(0, 3).forEach((link, i) => {
            const img = link.querySelector('img');
            const style = link.getAttribute('style') || '';
            const computed = window.getComputedStyle(link);

            results.push({
                index: i,
                hasImg: !!img,
                imgSrc: img?.src || 'N/A',
                imgDataSrc: img?.dataset?.src || 'N/A',
                imgSrcset: img?.srcset || 'N/A',
                styleAttr: style.substring(0, 200),
                bgImage: computed.getPropertyValue('background-image').substring(0, 200)
            });
        });

        return results;
    });

    console.log('\n📊 İlk 3 ürün analizi:');
    analysis.forEach(a => {
        console.log(`\n--- Ürün ${a.index} ---`);
        console.log('Has img tag:', a.hasImg);
        console.log('img.src:', a.imgSrc);
        console.log('img.data-src:', a.imgDataSrc);
        console.log('img.srcset:', a.imgSrcset);
        console.log('style attr:', a.styleAttr);
        console.log('background-image:', a.bgImage);
    });

    await browser.close();
}

analyzeHTML().catch(console.error);
