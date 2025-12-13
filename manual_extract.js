
// 1. CarrefourSA sitesine gidin: https://www.carrefoursa.com/market-alisverisi-tum-urunler-2025/c/9576?q=%3AbestSeller
// 2. F12 ile konsolu açın.
// 3. Aşağıdaki kodu yapıştırıp Enter'a basın.
// 4. İnen 'carrefoursa_products.json' dosyasını proje klasörüne atın.

(function () {
    const items = [];
    const cards = document.querySelectorAll('li.product-item-grid, .product-listing-item');

    console.log(`Bulunan Kart Sayısı: ${cards.length}`);

    cards.forEach(card => {
        try {
            const nameEl = card.querySelector('.item-name, h3, .product-card__title');
            if (!nameEl) return;
            const name = nameEl.innerText.trim();

            // Resim
            const imgEl = card.querySelector('img');
            let image = '';
            if (imgEl) {
                image = imgEl.getAttribute('data-src') || imgEl.getAttribute('data-original') || imgEl.src || '';
                if (image && !image.startsWith('http')) {
                    image = 'https://reimg-carrefoursa.mncdn.com' + image;
                }
            }

            // Fiyatlar
            let currentPrice = '0';
            let originalPrice = '0';
            let discountPercent = 0;

            // Güncel Fiyat
            const currentPriceEl = card.querySelector('.item-price, .price');
            if (currentPriceEl) {
                currentPrice = currentPriceEl.innerText.replace('TL', '').replace(/\n/g, '').trim();
            }

            // Eski Fiyat
            const oldPriceEl = card.querySelector('.price-old, .old-price');
            if (oldPriceEl) {
                originalPrice = oldPriceEl.innerText.replace('TL', '').replace(/\n/g, '').trim();
            } else {
                originalPrice = currentPrice;
            }

            // İndirim Hesapla
            // CarrefourSA Kart indirimi var mı?
            const isDiscounted = card.innerText.includes('CarrefourSA Kart') || card.querySelector('.price-dis');

            if (isDiscounted || originalPrice !== currentPrice) {
                const p1 = parseFloat(originalPrice.replace(',', '.'));
                const p2 = parseFloat(currentPrice.replace(',', '.'));
                if (p1 > p2) {
                    discountPercent = Math.round(((p1 - p2) / p1) * 100);
                }
            }

            if (currentPrice !== '0' && name) {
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
        } catch (e) {
            console.error('Kart hatası:', e);
        }
    });

    console.log(`✅ ${items.length} ürün başarıyla çekildi.`);

    if (items.length > 0) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(items, null, 4));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "carrefoursa_products.json");
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        console.log('⬇️ Dosya indirme başlatıldı!');
    } else {
        console.warn('⚠️ Hiç ürün bulunamadı. Lütfen sayfada ürünlerin yüklendiğinden emin olun.');
    }
})();
