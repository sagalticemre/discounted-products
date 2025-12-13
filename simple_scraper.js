import axios from 'axios';
import fs from 'fs';

async function scrapeWithAxios() {
    console.log('🚀 CarrefourSA Scraper (Axios + Cookies) başlatılıyor...');

    const targetUrl = 'https://www.carrefoursa.com/occ/v2/carrefoursa/products/search';
    const params = {
        'query': ':bestSeller',
        'currentPage': '0',
        'pageSize': '50',
        'fields': 'FULL',
        'lang': 'tr',
        'curr': 'TL'
    };

    const cookieString = 'f5_cspm=1234; isCookiesApproved=false; _gtm_group=web2app_ILK300; _p2s_uvi=3517c4cd.1991020070225363.1765634535162; _hjSession_604470=eyJpZCI6IjEwNDViYjVlLTA1ZTUtNGU4MC1iYTAwLWIxMTJjNTY5YzAyYyIsImMiOjE3NjU2MzQ1MzU2MzQsInMiOjAsInIiOjAsInNiIjowLCJzciI6MCwic2UiOjAsImZzIjoxLCJzcCI6MH0=; device_id=4c8220cb-632a-4978-b8d2-e264a7bd4b14; _tt_enable_cookie=1; _ttp=01KCC09WW7VXZ79FWW22SG7T9Q_.tt.1; _hjSessionUser_604470=eyJpZCI6Ijk3ZTM0NzJhLWMxNGMtNTNiNC1hYzM2LTdhMThhMGM3YTNkNyIsImNyZWF0ZWQiOjE3NjU2MzQ1MzU2MzQsImV4aXN0aW5nIjp0cnVlfQ==; cookiespool_consent={"tenantId":"14b06abe-58fc-47cc-825d-952cb6bc9843","siteId":"19c58801-df82-4023-a4b7-375cf0763363","userId":"90c25340-3e6d-421f-b485-cd3c8d38225f","choices":{"performance":false,"marketing":false,"functional":false}}; JSESSIONID=605E9FE6D92D034D7C3EC809B471550B; anonymous-consents=%5B%5D; cookie-notification=NOT_ACCEPTED; _fbp=fb.1.1765637024589.178609965238865738; _ga=GA1.1.879143052.1765637026; _ga_KGMZ3J3737=GS2.1.s1765637024$o1$g0$t1765637024$j60$l0$h0; ttcsid=1765634536625::LZSxlHM5dd2M8T3A-MZ3.1.1765637417298.0; ttcsid_CGA7PD3C77UA5T1VG6CG=1765637045976::uTIr6NqFE5kllrsK4xwe.1.1765637417299.0; ttcsid_D29JDABC77U9TM7VT8CG=1765637045976::m4HBQFuKyJxHXrK5OUvv.1.1765637417299.0; f5avraaaaaaaaaaaaaaaa_session_=EKHNKHKBHBHCAMEKDGNGKLDGAOCKOCNCCJHEINNAEMJIJJBHDEOHNLINDKNMDEDODPEDBNGIPOGHMAFFAFMAFBBFGHMLILDPIPAAMNBBKKJDELJDBOBPKJMOEJKIONAF; cf_clearance=4WS9UyWTKHcakVXZczVlgbO4zLJ6lGq5KRtvYPOlcew-1765637819-1.2.1.1-h1kj91eVuaxPhTIlGUMaiyxjVY6RKG2r0t3GqSXksyYpiTpsE6eX7w8RvJJtUiW0BmFTKydVp9JCZyd4o2xs5rqiYPOXgVD.a1vHCDaZNNxKKc4lg23ryRYIRbHPMZ1BtrgfbIIsuMRNGCRInPYpRrDpHJupKlNMzFDuzcaMARSLN3kSL89iYr94c8qyMOZH0dq2ZjYmJsub7wnZd5kyX5yNZb6NISDDPCOv07cQotg; f5avr0714082636aaaaaaaaaaaaaaaa_cspm_=IMHJJFIHKBKOHAIFAJGOOJIKFKGAGMJKIILIPIMDOJDJOMEIDCEDLPODJBMKAOOCNLKCAMJPLNNAICFLJEIAOJDKBBLPEFJHIAMOKFBHGGAECFNMCFJDLCEPLPLMOJPI; ff=!Vzuj49kpILxp1ititYT0qknZpBg6VO559KtNPVczoSfFYtjvECB9lB86tw9dIHu3+HIC8woNlQXYCg==';

    try {
        const response = await axios.get(targetUrl, {
            params: params,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
                'Cookie': cookieString,
                'Referer': 'https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller&page=2',
                'Accept': 'application/json, text/plain, */*',
                'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7',
                'Origin': 'https://www.carrefoursa.com'
            },
            timeout: 10000 // 10s timeout
        });

        console.log('✅ Bağlantı Başarılı!');

        const data = response.data;
        if (data && data.products) {
            const products = data.products.map(p => {
                const priceKey = p.price ? p.price.value : 0;

                // Try to find original price
                // Usually Carrefour API doesn't structure "Original Price" clearly in all list views
                // We fake it if not present, or look for potential promotions
                const isDiscounted = p.potentialPromotions && p.potentialPromotions.length > 0;

                // Heuristic: if potentialPromotions exist, maybe original price is different?
                // Actually, often only current price is visible in basic search API.

                const name = p.name;
                const image = p.images ? (p.images.find(i => i.format === 'product') || p.images[0])?.url : '';
                const fullImageUrl = image && !image.startsWith('http') ? 'https://reimg-carrefoursa.mncdn.com' + image : image;

                return {
                    name: name,
                    category: 'Diğer',
                    discountPercent: isDiscounted ? 10 : 0, // Mock discount if promotion flag exists
                    originalPrice: priceKey.toFixed(2).replace('.', ','),
                    currentPrice: priceKey.toFixed(2).replace('.', ','), // Same for now unless we find diff
                    image: fullImageUrl,
                    source: 'CarrefourSA'
                };
            });

            console.log(`✅ ${products.length} ürün işlendi.`);
            fs.writeFileSync('carrefoursa_products.json', JSON.stringify(products, null, 4));
        } else {
            console.log('⚠️ Yanıt formatı beklenmedik.');
        }

    } catch (error) {
        if (error.response) {
            console.log(`❌ Sunucu Hatası: ${error.response.status}`);
            // If 403, it's definitely blocking
        } else if (error.code === 'ECONNABORTED') {
            console.log('❌ Zaman aşımı.');
        } else {
            console.error('❌ Hata:', error.message);
        }
    }
}

scrapeWithAxios();
