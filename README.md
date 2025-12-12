# 🛒 A101 İndirim Radar

A101 "Haftanın Yıldızları" sayfasındaki indirimli ürünleri (API üzerinden) çekip, modern ve kullanıcı dostu bir arayüzde filtreleme/sıralama seçenekleriyle gösteren web projesi.

## 🚀 Özellikler

- **Tam Otomatik Veri Çekme:** A101'in gizli API'sini kullanarak, sayfa kaydırmaya (scroll) gerek kalmadan tüm 70+ ürünü tek seferde çeker.
- **Kategorizasyon:** Ürünleri türlerine göre (Temizlik, Süt Ürünleri, Gıda vb.) otomatik gruplar ve filtreler.
- **Akıllı Sıralama:**
  - İndirim Oranı (Yüksekten Düşüğe)
  - Fiyat (Ucuzdan Pahalıya)
  - Fiyat (Pahalıdan Ucuza)
- **Modern Arayüz:** Glassmorphism tasarımı, responsive (mobil uyumlu) yapı.

## 🛠️ Kurulum ve Çalıştırma

Projede **Backend** (Veri çekme) için Python, **Frontend** (Arayüz) için saf HTML/CSS/JS kullanılmıştır.

### 1. Verileri Güncelleme (Scraping)
Güncel verileri çekmek için:
```bash
python3 transform_products.py
```
Bu işlem `dio.a101.com.tr` API'sine bağlanır, verileri çeker ve `app.js` dosyasını otomatik günceller.

### 2. Siteyi Başlatma
Siteyi yerel sunucuda görmek için:
```bash
python3 -m http.server 8080
```
Tarayıcınızda `http://localhost:8080` adresine gidin.

## 📂 Dosya Yapısı

- `index.html`: Ana sayfa iskeleti.
- `styles.css`: Modern tema ve responsive stiller.
- `app.js`: Filtreleme, sıralama ve ürün listeleme mantığı.
- `transform_products.py`: API'den JSON çekip frontend formatına dönüştüren Python scripti.
- `scraper.js`: Alternatif Puppeteer tabanlı scraper (Yedek).

## 📝 Notlar
Bu proje eğitim amaçlıdır. A101'in altyapısındaki değişiklikler kodun çalışmasını etkileyebilir.
