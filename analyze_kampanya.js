import { firefox } from 'playwright';
import fs from 'fs';

async function analyzeKampanyalar() {
    console.log('🔍 Kampanyalar sayfası analiz ediliyor...');

    const browser = await firefox.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0',
        viewport: { width: 1920, height: 1080 },
        locale: 'tr-TR',
    });

    const page = await context.newPage();

    await page.goto('https://www.carrefoursa.com/kampanyalar', {
        waitUntil: 'networkidle',
        timeout: 60000
    });

    await page.waitForTimeout(3000);

    // Analyze page structure
    const analysis = await page.evaluate(() => {
        const result = {
            allLinks: [],
            campaignBanners: [],
            productLinks: []
        };

        // Find all links
        document.querySelectorAll('a[href]').forEach(a => {
            const href = a.href;
            const text = a.innerText?.trim().substring(0, 50);
            if (href.includes('carrefoursa.com') && !href.includes('javascript')) {
                result.allLinks.push({ href, text });
            }
        });

        // Find campaign-related elements
        document.querySelectorAll('[class*="campaign"], [class*="banner"], [class*="promo"]').forEach(el => {
            const link = el.querySelector('a')?.href;
            const text = el.innerText?.trim().substring(0, 100);
            if (link) {
                result.campaignBanners.push({ link, text });
            }
        });

        // Find any category links
        document.querySelectorAll('a[href*="/c/"]').forEach(a => {
            result.productLinks.push({ href: a.href, text: a.innerText?.trim().substring(0, 50) });
        });

        return result;
    });

    console.log('\n📋 Bulunan linkler:');
    console.log(`   Toplam link: ${analysis.allLinks.length}`);
    console.log(`   Kampanya banner: ${analysis.campaignBanners.length}`);
    console.log(`   Kategori linki: ${analysis.productLinks.length}`);

    // Show some campaign banners
    console.log('\n🎯 Kampanya Linkleri:');
    analysis.campaignBanners.slice(0, 5).forEach((b, i) => {
        console.log(`${i + 1}. ${b.link}`);
        console.log(`   ${b.text}`);
    });

    // Show category links
    console.log('\n📂 Kategori Linkleri:');
    analysis.productLinks.slice(0, 10).forEach((l, i) => {
        console.log(`${i + 1}. ${l.href}`);
    });

    // Save full analysis
    fs.writeFileSync('kampanya_analysis.json', JSON.stringify(analysis, null, 2));
    console.log('\n💾 Analiz kampanya_analysis.json dosyasına kaydedildi.');

    await browser.close();
}

analyzeKampanyalar().catch(console.error);
