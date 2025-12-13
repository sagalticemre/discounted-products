// A101 Haftanın Yıldızları - İndirimli Ürünler
// A101 HTML yapısına göre ürün verileri

// Gerçek A101 ürünleri - Console'dan çekilecek
// Bu verileri güncellemek için A101 sayfasında aşağıdaki kodu çalıştırın ve sonucu buraya yapıştırın
let a101Products = [
    {
        "name": "Omo Express Fresh Beyaz ve Renkliler Sıvı Deterjan 1480 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 42,
        "originalPrice": "344,75",
        "currentPrice": "199,90",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/TlBjqCq2p-_550x550.png"
    },
    {
        "name": "Omo Express Fresh Beyazlar Sıvı Deterjan 1480 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 42,
        "originalPrice": "344,75",
        "currentPrice": "199,90",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/opuKzSLr2U_550x550.png"
    },
    {
        "name": "Sütaş Kaşar Peyniri 500 G",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 26,
        "originalPrice": "235,00",
        "currentPrice": "175,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/D9ar7UZmUa_550x550.png"
    },
    {
        "name": "Torku Tam Yağlı Beyaz Peynir 1 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 22,
        "originalPrice": "279,00",
        "currentPrice": "219,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/mwIFFqtzHt_550x550.png"
    },
    {
        "name": "İçim Kaşar Peyniri 500 G",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 26,
        "originalPrice": "229,00",
        "currentPrice": "169,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/n6o7mDQldQ_550x550.png"
    },
    {
        "name": "Bingo Pro Bulaşık Makinesi Kapsülü 36'lı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 28,
        "originalPrice": "257,50",
        "currentPrice": "185,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/tMk23AqN-y_550x550.png"
    },
    {
        "name": "Komili Ayçiçek Yağı 5 L",
        "category": "Temel Gıda",
        "discountPercent": 9,
        "originalPrice": "494,50",
        "currentPrice": "449,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/iuvzqu1iyS_550x550.png"
    },
    {
        "name": "Torku Yoğurt 5 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 31,
        "originalPrice": "259,00",
        "currentPrice": "179,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/aEuJA14aCK_550x550.png"
    },
    {
        "name": "Yörükoğlu Kaşar Peyniri 500 G",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 25,
        "originalPrice": "225,00",
        "currentPrice": "169,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/Z9SwHdK9jc_550x550.png"
    },
    {
        "name": "Pınar Labne 180 G",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 17,
        "originalPrice": "69,00",
        "currentPrice": "57,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/MfZdbWQ37x_550x550.png"
    },
    {
        "name": "İçim Yarım Yağlı Yoğurt 5 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 31,
        "originalPrice": "259,00",
        "currentPrice": "179,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/QVxcto8cA7_550x550.png"
    },
    {
        "name": "Kaanlar Trakya Tam Yağlı Beyaz Peynir 1 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 22,
        "originalPrice": "279,00",
        "currentPrice": "219,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/AF1Xvll2kh_550x550.png"
    },
    {
        "name": "Yörsan Yarım Yağlı Yoğurt 5 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 31,
        "originalPrice": "259,00",
        "currentPrice": "179,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/0fVZx32YgI_550x550.png"
    },
    {
        "name": "Çaykur Rize Turist Çay 500 G",
        "category": "Su, İçecek",
        "discountPercent": 11,
        "originalPrice": "150,95",
        "currentPrice": "135,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/gHcknCB-wM_550x550.png"
    },
    {
        "name": "Eker Yarım Yağlı Yoğurt 5 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 31,
        "originalPrice": "259,00",
        "currentPrice": "179,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/MhIFlHFkfu_550x550.png"
    },
    {
        "name": "Nar Toz Şeker 1 Kg",
        "category": "Temel Gıda",
        "discountPercent": 10,
        "originalPrice": "52,50",
        "currentPrice": "47,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/H3eIv94Q26_550x550.png"
    },
    {
        "name": "Borşeker Toz Şeker 1000 G",
        "category": "Temel Gıda",
        "discountPercent": 10,
        "originalPrice": "52,50",
        "currentPrice": "47,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/QiVPsWfxt0_550x550.png"
    },
    {
        "name": "Nuh'un Ankara Yüksük Makarna 500 G",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "30,00",
        "currentPrice": "25,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ZNb7-mm0pX_550x550.png"
    },
    {
        "name": "Pınar Beyaz Sürülebilir Taze Peynir 180 G",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 18,
        "originalPrice": "72,50",
        "currentPrice": "59,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/32pNGPwODz_550x550.png"
    },
    {
        "name": "Balküpü Toz Şeker 1 Kg",
        "category": "Temel Gıda",
        "discountPercent": 10,
        "originalPrice": "52,50",
        "currentPrice": "47,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/-d21QgvCe1_550x550.png"
    },
    {
        "name": "Nuh'un Ankara Burgu Makarna 500 G",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "30,00",
        "currentPrice": "25,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/91u6MAyQRu_550x550.png"
    },
    {
        "name": "Irmak Toz Şeker 1 Kg",
        "category": "Temel Gıda",
        "discountPercent": 10,
        "originalPrice": "52,50",
        "currentPrice": "47,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/vCsRcF5LtG_550x550.png"
    },
    {
        "name": "Nuh'un Ankara Fiyonk Makarna 500 G",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "30,00",
        "currentPrice": "25,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/1Kd13lgbRu_550x550.png"
    },
    {
        "name": "Doğuş Toz Şeker 1 KG",
        "category": "Temel Gıda",
        "discountPercent": 10,
        "originalPrice": "52,50",
        "currentPrice": "47,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/Y0Krt9WTaK_550x550.png"
    },
    {
        "name": "Nuh'un Ankara Spagetti Makarna 500 G",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "30,00",
        "currentPrice": "25,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/532lTM9Vob_550x550.png"
    },
    {
        "name": "Nuh'un Ankara Arpa Şehriye 500 G",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "30,00",
        "currentPrice": "25,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/fdhR9ysZkK_550x550.png"
    },
    {
        "name": "Keskinoğlu Piliç Döner 200 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 13,
        "originalPrice": "79,00",
        "currentPrice": "69,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/CnpWEB2MwH_550x550.png"
    },
    {
        "name": "Nimet Dondurulmuş Mini Rulo Börek Patatesli 500 G",
        "category": "Donuk, Hazır Yemek, Meze",
        "discountPercent": 14,
        "originalPrice": "69,50",
        "currentPrice": "59,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/CTYqMHDmEX_550x550.png"
    },
    {
        "name": "Gedik Piliç Döner 200 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 13,
        "originalPrice": "79,00",
        "currentPrice": "69,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/jMYEdmMKY3_550x550.png"
    },
    {
        "name": "Nimet Dondurulmuş Mini Rulo Börek Patlıcanlı 500 G",
        "category": "Donuk, Hazır Yemek, Meze",
        "discountPercent": 14,
        "originalPrice": "69,50",
        "currentPrice": "59,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/nx3sedhOaT_550x550.png"
    },
    {
        "name": "Öncü Acı Biber Salçası 900 G",
        "category": "Temel Gıda",
        "discountPercent": 18,
        "originalPrice": "169,90",
        "currentPrice": "139,90",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/xloqdysSl4_550x550.png"
    },
    {
        "name": "Lezita Piliç Döner 200 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 13,
        "originalPrice": "79,00",
        "currentPrice": "69,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/7icap2LaXK_550x550.png"
    },
    {
        "name": "Nimet Dondurulmuş Mini Rulo Börek Ispanaklı Peynirli 500 G",
        "category": "Donuk, Hazır Yemek, Meze",
        "discountPercent": 14,
        "originalPrice": "69,50",
        "currentPrice": "59,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ams2VydEbW_550x550.png"
    },
    {
        "name": "Öncü Tatlı Biber Salçası 900 G",
        "category": "Temel Gıda",
        "discountPercent": 18,
        "originalPrice": "169,90",
        "currentPrice": "139,90",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/jA2nF2TRFo_550x550.png"
    },
    {
        "name": "Seyidoğlu Tahin 1 Kg",
        "category": "Süt Ürünleri, Kahvaltılık",
        "discountPercent": 32,
        "originalPrice": "279,00",
        "currentPrice": "189,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/kHf4TI11-M_550x550.png"
    },
    {
        "name": "Beşler Piliç Kangal Sucuk 400 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 17,
        "originalPrice": "105,00",
        "currentPrice": "87,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/yI9usT86Zy_550x550.png"
    },
    {
        "name": "Doyfarm Piliç Döner 200 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 13,
        "originalPrice": "79,00",
        "currentPrice": "69,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/BCeDoU61JX_550x550.png"
    },
    {
        "name": "Beşler Piliç Kokteyl Sosis 280 G",
        "category": "Et, Tavuk, Şarküteri",
        "discountPercent": 17,
        "originalPrice": "69,50",
        "currentPrice": "57,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/NGVc007YPD_550x550.png"
    },
    {
        "name": "Ülker Bütün Fındıklı Çikolata 80 G ",
        "category": "Atıştırmalık",
        "discountPercent": 35,
        "originalPrice": "100,00",
        "currentPrice": "65,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ice3G7qJg6_550x550.png"
    },
    {
        "name": "ABC Gül Konsantre Yumuşatıcı 1440 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 21,
        "originalPrice": "159,00",
        "currentPrice": "125,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/rIwVIk2UC1_550x550.png"
    },
    {
        "name": "Bingo Toz Deterjan 10 Kg",
        "category": "Temizlik Ürünleri",
        "discountPercent": 26,
        "originalPrice": "529,00",
        "currentPrice": "389,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/gjTcUUqYlF_550x550.png"
    },
    {
        "name": "Miss Arap Sabunu 1 L",
        "category": "Temizlik Ürünleri",
        "discountPercent": 28,
        "originalPrice": "72,50",
        "currentPrice": "52,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/WDlcxouzf8_550x550.png"
    },
    {
        "name": "ABC Lotus Konsantre Yumuşatıcı 1440 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 21,
        "originalPrice": "159,00",
        "currentPrice": "125,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/xQDBpw2yFs_550x550.png"
    },
    {
        "name": "Ülker Bütün Bademli Çikolata 80 G ",
        "category": "Atıştırmalık",
        "discountPercent": 35,
        "originalPrice": "100,00",
        "currentPrice": "65,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/p0XTlcRUjQ_550x550.png"
    },
    {
        "name": "Ülker Çubuk Kraker 80 G ",
        "category": "Atıştırmalık",
        "discountPercent": 21,
        "originalPrice": "9,50",
        "currentPrice": "7,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ZwPy7Yc7d3_550x550.png"
    },
    {
        "name": "Bebelac Bebek Maması Biberon 2 400 G",
        "category": "Anne Bebek",
        "discountPercent": 26,
        "originalPrice": "379,00",
        "currentPrice": "280,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/hcq8Q1e-XZ_550x550.png"
    },
    {
        "name": "Bebelac Bebek Maması Biberon 3 400 G",
        "category": "Anne Bebek",
        "discountPercent": 26,
        "originalPrice": "379,00",
        "currentPrice": "280,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/0i0Z55VqpK_550x550.png"
    },
    {
        "name": "Ülker Bütün Antep Fıstıklı Çikolata 77 G ",
        "category": "Atıştırmalık",
        "discountPercent": 32,
        "originalPrice": "125,00",
        "currentPrice": "85,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/BDDFMULdQu_550x550.png"
    },
    {
        "name": "Bebelac Bebek Maması Biberon 4 400 G",
        "category": "Anne Bebek",
        "discountPercent": 26,
        "originalPrice": "379,00",
        "currentPrice": "280,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/-OrRojoJ-U_550x550.png"
    },
    {
        "name": "Ülker Çilekli Sütlü Kare Çikolata 60 G ",
        "category": "Atıştırmalık",
        "discountPercent": 37,
        "originalPrice": "62,50",
        "currentPrice": "39,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/JYsOSN6MDM_550x550.png"
    },
    {
        "name": "Nestle Antep Fıstıklı Çikolata 60 G",
        "category": "Atıştırmalık",
        "discountPercent": 47,
        "originalPrice": "93,00",
        "currentPrice": "49,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/1R8vgGzhrK_550x550.png"
    },
    {
        "name": "Eti Browni Intense Fındıklı Kek 48 G",
        "category": "Atıştırmalık",
        "discountPercent": 25,
        "originalPrice": "20,00",
        "currentPrice": "15,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/r-OielI4ha_550x550.png"
    },
    {
        "name": "Yeğenler Buğday Un 5 Kg ",
        "category": "Temel Gıda",
        "discountPercent": 5,
        "originalPrice": "109,00",
        "currentPrice": "103,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/VDuuaQj7xU_550x550.png"
    },
    {
        "name": "Torku Favorimo Sade Kek 20x30 G",
        "category": "Atıştırmalık",
        "discountPercent": 50,
        "originalPrice": "150,00",
        "currentPrice": "75,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ZxHXDjxz6N_550x550.png"
    },
    {
        "name": "Ozmo Hoppo Çikolata Kremalı Bisküvi 12x25 G ",
        "category": "Atıştırmalık",
        "discountPercent": 40,
        "originalPrice": "165,00",
        "currentPrice": "99,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/OwiX-9h6Eg_550x550.png"
    },
    {
        "name": "Bebeto Wacky Sticks Bites 135 G ",
        "category": "Atıştırmalık",
        "discountPercent": 39,
        "originalPrice": "39,50",
        "currentPrice": "24,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/NKVgFIhdl-_550x550.png"
    },
    {
        "name": "Clear Men Cool Sport Menthol Şampuan 350 ml ",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/s4VzVtHjfS_550x550.png"
    },
    {
        "name": "Clear Erkek Dökülme Karşıtı Şampuan 350 ml",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/9RDeiyLIEd_550x550.png"
    },
    {
        "name": "Clear Yumuşak Ve Parlak Kiraz Çiçeği Şampuan 350 ml",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/6mOmfbDnwh_550x550.png"
    },
    {
        "name": "Eti Karam Gurme Bitter Çikolata Kaplı Antep Fıstıklı Kremalı Gofret 36 G ",
        "category": "Atıştırmalık",
        "discountPercent": 20,
        "originalPrice": "55,00",
        "currentPrice": "44,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/bSX8WPCdmT_550x550.png"
    },
    {
        "name": "Clear Kadın Dökülme Karşıtı Şampuan 350 ml ",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/2TrMMuQs1q_550x550.png"
    },
    {
        "name": "Coca Cola Gazlı İçecek 3 L",
        "category": "Su, İçecek",
        "discountPercent": 10,
        "originalPrice": "96,00",
        "currentPrice": "86,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/VY5ATLeUB7_550x550.png"
    },
    {
        "name": "Didi Şeftali Aromalı Soğuk Çay 6x330 ml ",
        "category": "Su, İçecek",
        "discountPercent": 33,
        "originalPrice": "135,00",
        "currentPrice": "90,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/N9r-IpBG9a_550x550.png"
    },
    {
        "name": "Omo Express Fresh Renkli ve Siyahlar Sıvı Deterjan 1480 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 42,
        "originalPrice": "344,75",
        "currentPrice": "199,90",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/xY35BlVxeZ_550x550.png"
    },
    {
        "name": "Torku Sütlü Çikolata 60 G",
        "category": "Atıştırmalık",
        "discountPercent": 42,
        "originalPrice": "59,50",
        "currentPrice": "34,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/fF9llW6Wwh_550x550.png"
    },
    {
        "name": "Eti Puf Marshmallowlu Tuzlu Karamelli Dolgulu Bisküvi 20 G",
        "category": "Atıştırmalık",
        "discountPercent": 28,
        "originalPrice": "6,90",
        "currentPrice": "5,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/LednpjoK7c_550x550.png"
    },
    {
        "name": "Sleepy Bio Gece Hijyenik Ped 10'lu",
        "category": "Kişisel Bakım",
        "discountPercent": 50,
        "originalPrice": "70,00",
        "currentPrice": "35,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/Vnf4tNbXNO_550x550.png"
    },
    {
        "name": "Sleepy Bio Normal Hijyenik Ped 14'lü",
        "category": "Kişisel Bakım",
        "discountPercent": 50,
        "originalPrice": "70,00",
        "currentPrice": "35,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/GGF8gZpga2_550x550.png"
    },
    {
        "name": "Sleepy Bio Uzun Hijyenik Ped 12'li",
        "category": "Kişisel Bakım",
        "discountPercent": 50,
        "originalPrice": "70,00",
        "currentPrice": "35,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/MiMK-jkHpQ_550x550.png"
    },
    {
        "name": "SPK Jelibon Şeftali Yumuşak Şeker 160 G",
        "category": "Atıştırmalık",
        "discountPercent": 63,
        "originalPrice": "79,50",
        "currentPrice": "29,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ozZT9ST1B8_550x550.png"
    },
    {
        "name": "Nimet Buğday Unu 5 Kg",
        "category": "Temel Gıda",
        "discountPercent": 5,
        "originalPrice": "109,00",
        "currentPrice": "103,50",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/fhf1rcOhDI_550x550.png"
    },
    {
        "name": "Clear Men Hızlı Stil 2'si 1 Arada Şampuan 350 ml",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/ahosmH94yQ_550x550.png"
    },
    {
        "name": "Clear Men Kepeğe Karşı Etkili Şampuan 350 ml",
        "category": "Kişisel Bakım",
        "discountPercent": 45,
        "originalPrice": "199,00",
        "currentPrice": "109,00",
        "image": "https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/get/jnoj9rxjel_550x550.png"
    },
    {
        "name": "Avokado Adet",
        "category": "Meyve, Sebze",
        "discountPercent": 60,
        "originalPrice": "49,90 TL",
        "currentPrice": "19,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30009244/30009244_0_MC/8796376399922_1613633295167.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Kahve Dünyası Orta Kavrulmuş Türk Kahvesi 100 g",
        "category": "İçecekler",
        "discountPercent": 38,
        "originalPrice": "79,95 TL",
        "currentPrice": "49,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30463831/30463831_0_MC/8858768900146_1706789643655.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Limon Mayer kg",
        "category": "Meyve, Sebze",
        "discountPercent": 43,
        "originalPrice": "69,90 TL",
        "currentPrice": "39,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30006959/30006959_0_MC/8796341895218_1663002606516.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Balküpü Toz Şeker 5 Kg",
        "category": "Temel Gıda",
        "discountPercent": 17,
        "originalPrice": "229,90 TL",
        "currentPrice": "189,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30086732/30086732_0_MC/8796862513202_1680264092286.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Havuç kg",
        "category": "Meyve, Sebze",
        "discountPercent": 60,
        "originalPrice": "49,95 TL",
        "currentPrice": "19,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30088527/30088527_0_MC/8796877226034_1528879600856.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Çift Kat Kağıt Havlu 12li",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "134,90 TL",
        "currentPrice": "67,45 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30389579/30389579_0_MC/8842546380850_1658482704879.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Washington Portakal kg",
        "category": "Meyve, Sebze",
        "discountPercent": 43,
        "originalPrice": "69,90 TL",
        "currentPrice": "39,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30025606/30025606_0_MC/8796454092850_1528879479182.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Maydanoz Adet",
        "category": "Meyve, Sebze",
        "discountPercent": 41,
        "originalPrice": "16,90 TL",
        "currentPrice": "9,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30015608/30015608_0_MC/8796394848306_1528879446310.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Domates Kokteyl 500 gr Adet",
        "category": "Meyve, Sebze",
        "discountPercent": 38,
        "originalPrice": "39,90 TL",
        "currentPrice": "24,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30092970/30092970_0_MC/8858006913074_1703144271373.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Lezita Tabaklı Fileto Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 23,
        "originalPrice": "167,90 TL",
        "currentPrice": "129,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30064164/30064164_0_MC/8796719677490_1577687877510.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Salatalık Çengelköy 500 gr Adet",
        "category": "Meyve, Sebze",
        "discountPercent": 38,
        "originalPrice": "39,90 TL",
        "currentPrice": "24,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30163743/30163743_0_MC/8858006945842_1703144271434.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sek Süt 1 Litre",
        "category": "Süt Ürünleri",
        "discountPercent": 30,
        "originalPrice": "56,95 TL",
        "currentPrice": "39,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30099473/30099473_0_MC/8797738401842_1553147564834.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mandalina Satsuma Kg",
        "category": "Meyve, Sebze",
        "discountPercent": 50,
        "originalPrice": "39,90 TL",
        "currentPrice": "19,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30029788/30029788_0_MC/8796476571698_1530714383960.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Çift Katlı 32li Tuvalet Kağıdı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 40,
        "originalPrice": "169,90 TL",
        "currentPrice": "101,94 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30483299/30483299_0_MC/8865718075442_1741010749192.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "BlueberryYaban Mersini İthal 125 g",
        "category": "Meyve, Sebze",
        "discountPercent": 30,
        "originalPrice": "99,90 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30082358/30082358_0_MC/8797680500786_1499977605000.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Poşetli Bütün Piliç Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 22,
        "originalPrice": "89,99 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30089743/30089743_0_MC/8796906127410_1740146175191.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Avoya Doğal Maden Suyu 6X200 ml",
        "category": "İçecekler",
        "discountPercent": 22,
        "originalPrice": "49,95 TL",
        "currentPrice": "38,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30476256/30476256_0_MC/8863630590002_1728298024425.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Patlıcan Kemer Pazar",
        "category": "Meyve, Sebze",
        "discountPercent": 20,
        "originalPrice": "49,90 TL",
        "currentPrice": "39,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30102894/30102894_0_MC/8808888467506_1530714423089.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour 3 Kat 300 Yaprak Dev Havlu",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "79,00 TL",
        "currentPrice": "39,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30424200/30424200_0_MC/8853536440370_1691139266468.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Beta Yüksek Tepeler Türk Çayı 1000 Gr",
        "category": "İçecekler",
        "discountPercent": 41,
        "originalPrice": "285,90 TL",
        "currentPrice": "169,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30258121/30258121_0_MC/8815145877554_1642164872861.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Familia Natural Kağıt Havlu 16lı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "328,95 TL",
        "currentPrice": "164,48 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30340802/30340802_0_MC/8834956361778_1759829859407.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Duru Zeyinyağı Özlü Sıvı Sabun 3 L",
        "category": "Kişisel Bakım",
        "discountPercent": 67,
        "originalPrice": "299,90 TL",
        "currentPrice": "99,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30394251/30394251_0_MC/8862580604978_1724952461186.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Bütün Türk Somonu kg ",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 32,
        "originalPrice": "349,00 TL",
        "currentPrice": "239,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30279538/30279538_0_MC/8850698010674_1705666139642.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Dana Kıyma 1420 Yağ Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 10,
        "originalPrice": "729,90 TL",
        "currentPrice": "659,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30054577/30054577_0_MC/8796639789106_1705921453041.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mandalina Satsuma İzmir kg",
        "category": "Meyve, Sebze",
        "discountPercent": 43,
        "originalPrice": "69,95 TL",
        "currentPrice": "39,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30087934/30087934_0_MC/8796870541362_1530714413229.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Kestane Yerli kg",
        "category": "Meyve, Sebze",
        "discountPercent": 34,
        "originalPrice": "299,95 TL",
        "currentPrice": "199,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30092102/30092102_0_MC/8796919726130_1543318739536.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Bio Organik Yumurta 10lu",
        "category": "Süt Ürünleri",
        "discountPercent": 24,
        "originalPrice": "129,90 TL",
        "currentPrice": "99,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30259863/30259863_0_MC/8815491743794_1571737901662.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Danone Laktozsuz Süt Uht 1l",
        "category": "Süt Ürünleri",
        "discountPercent": 24,
        "originalPrice": "62,50 TL",
        "currentPrice": "47,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30412852/30412852_0_MC/8847000305714_1674823774959.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Trabzon Hurması kg",
        "category": "Meyve, Sebze",
        "discountPercent": 13,
        "originalPrice": "79,90 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30055732/30055732_0_MC/8812280971314_1761893018140.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Karnabahar kg",
        "category": "Meyve, Sebze",
        "discountPercent": 6,
        "originalPrice": "52,95 TL",
        "currentPrice": "49,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30017748/30017748_0_MC/8796406546482_1528879452971.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Peros Renk Uzmanı Sıvı Çamaşır Deterjanı Renkliler 3 L",
        "category": "Temizlik Ürünleri",
        "discountPercent": 67,
        "originalPrice": "299,90 TL",
        "currentPrice": "99,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30483415/30483415_0_MC/8865370275890_1737719620625.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Piliç Baget Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 19,
        "originalPrice": "105,60 TL",
        "currentPrice": "85,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30098642/30098642_0_MC/8797011574834_1731565422470.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Baby Turco Zeytinyağlı 90Lı Islak Havlu",
        "category": "Bebek Ürünleri",
        "discountPercent": 40,
        "originalPrice": "54,95 TL",
        "currentPrice": "32,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30391923/30391923_0_MC/8842923343922_1659615197319.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Tabaklı Ciğer Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 17,
        "originalPrice": "55,00 TL",
        "currentPrice": "45,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30089745/30089745_0_MC/8796906192946_1731565422354.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Çift Kat Kağıt Havlu 6lı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "69,90 TL",
        "currentPrice": "34,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30389387/30389387_0_MC/8842546315314_1658482704642.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Ekici Taze Kaşar Peyniri 600 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 50,
        "originalPrice": "399,95 TL",
        "currentPrice": "199,98 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30259312/30259312_0_MC/8839636713522_1645521554937.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "CocaCola 6X250 ml Kutu",
        "category": "İçecekler",
        "discountPercent": 41,
        "originalPrice": "245,00 TL",
        "currentPrice": "145,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30217094/30217094_0_MC/8808382824498_1676637334322.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Lezita Tabaklı But Izgara Derisiz Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 10,
        "originalPrice": "154,90 TL",
        "currentPrice": "139,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30064285/30064285_0_MC/8796720365618_1577687880344.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Starking Elma kg",
        "category": "Meyve, Sebze",
        "discountPercent": 20,
        "originalPrice": "99,90 TL",
        "currentPrice": "79,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30032860/30032860_0_MC/8796493414450_1528879497356.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Söke Un 2 Kg",
        "category": "Temel Gıda",
        "discountPercent": 35,
        "originalPrice": "91,90 TL",
        "currentPrice": "59,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30143704/30143704_0_MC/8797169942578_1533878581424.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Kapya Biber kg",
        "category": "Meyve, Sebze",
        "discountPercent": 36,
        "originalPrice": "109,90 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30096974/30096974_0_MC/8796979855410_1528879619389.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit But Pirzola Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 15,
        "originalPrice": "136,60 TL",
        "currentPrice": "115,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30098641/30098641_0_MC/8797011542066_1731565422419.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Çift Katlı Tuvalet Kağıdı 16lı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 40,
        "originalPrice": "99,90 TL",
        "currentPrice": "59,94 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30483298/30483298_0_MC/8869395497010_1756979136760.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Pastorize Süt 1 L",
        "category": "Süt Ürünleri",
        "discountPercent": 11,
        "originalPrice": "43,50 TL",
        "currentPrice": "38,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30373694/30373694_0_MC/8838530269234_1640361282590.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Dana But Biftek Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 17,
        "originalPrice": "919,90 TL",
        "currentPrice": "759,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30054514/30054514_0_MC/8796638806066_1705921452911.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sleepy Pine Yüzey Temizleme Havlusu Çam Ferahlığı 100lü",
        "category": "Temizlik Ürünleri",
        "discountPercent": 48,
        "originalPrice": "134,95 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30500094/30500094_0_MC/8870939983922_1762508516647.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mango Adet",
        "category": "Meyve, Sebze",
        "discountPercent": 29,
        "originalPrice": "69,95 TL",
        "currentPrice": "49,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30009345/30009345_0_MC/8796377186354_1616446879396.png",
        "source": "CarrefourSA"
    },
    {
        "name": "Dana Sote Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 17,
        "originalPrice": "919,90 TL",
        "currentPrice": "759,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30054454/30054454_0_MC/8796637986866_1705921452746.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Kumkuat 250 g",
        "category": "Meyve, Sebze",
        "discountPercent": 50,
        "originalPrice": "39,90 TL",
        "currentPrice": "19,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30240470/30240470_0_MC/8870951354418_1762858369641.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Yudum Ayçiçek Yağı 4 Lt",
        "category": "Temel Gıda",
        "discountPercent": 12,
        "originalPrice": "429,90 TL",
        "currentPrice": "379,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30254360/30254360_0_MC/8814325465138_1738922579897.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "CocaCola Zero Sugar 6X250 ml Kutu",
        "category": "İçecekler",
        "discountPercent": 41,
        "originalPrice": "245,00 TL",
        "currentPrice": "145,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30217095/30217095_0_MC/8808382791730_1677054019842.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Jumbo Sosis 4lü 330 G",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 27,
        "originalPrice": "95,90 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30098665/30098665_0_MC/8797012033586_1717149019177.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Baby Turco Beyaz Sabun 90Lı Islak Havlu",
        "category": "Bebek Ürünleri",
        "discountPercent": 40,
        "originalPrice": "54,95 TL",
        "currentPrice": "32,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30391924/30391924_0_MC/8842923606066_1659615199388.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "CocaCola 15 L Pet",
        "category": "İçecekler",
        "discountPercent": 10,
        "originalPrice": "70,00 TL",
        "currentPrice": "63,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30092312/30092312_0_MC/8796922445874_1676637330597.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Eti Lifalif İnce Öğütülmüş Yulaf Ezmesi 350g",
        "category": "Süt Ürünleri",
        "discountPercent": 40,
        "originalPrice": "73,00 TL",
        "currentPrice": "43,80 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30276083/30276083_0_MC/8822643720242_1601817702642.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Eco Planet Kağıt Havlu 12li",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "125,00 TL",
        "currentPrice": "62,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30456714/30456714_0_MC/8857087934514_1700224238914.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sıkma Portakal kg",
        "category": "Meyve, Sebze",
        "discountPercent": 13,
        "originalPrice": "45,90 TL",
        "currentPrice": "39,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30092100/30092100_0_MC/8804879761458_1528879608508.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Çift Katlı Dev Havlu 1 Kg",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "135,00 TL",
        "currentPrice": "67,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30429221/30429221_0_MC/8854357737522_1692791026430.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Başyazıcı İnan Kavurma 100 g",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 43,
        "originalPrice": "226,90 TL",
        "currentPrice": "129,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30481919/30481919_0_MC/8864975388722_1735801574563.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Deveci Armut kg",
        "category": "Meyve, Sebze",
        "discountPercent": 18,
        "originalPrice": "109,90 TL",
        "currentPrice": "89,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30018842/30018842_0_MC/8796412903474_1528879457743.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Bütün Piliç XL Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 22,
        "originalPrice": "89,99 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30130110/30130110_0_MC/8797141073970_1528879650499.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Uno Büyük Tost Ekmeği 550 g",
        "category": "Fırın",
        "discountPercent": 14,
        "originalPrice": "70,00 TL",
        "currentPrice": "59,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30298076/30298076_0_MC/8829146562610_1727342197681.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Eti Lifalif Yulaf Ezmesi 500 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 40,
        "originalPrice": "73,00 TL",
        "currentPrice": "43,80 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30023663/30023663_0_MC/8796441935922_1591793750931.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mengen Çiftliği Tereyağı 1000 g",
        "category": "Süt Ürünleri",
        "discountPercent": 35,
        "originalPrice": "615,95 TL",
        "currentPrice": "399,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30478202/30478202_0_MC/8863902695474_1759302459289.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sırma Doğal Maden Suyu 6x200 ml",
        "category": "İçecekler",
        "discountPercent": 40,
        "originalPrice": "57,50 TL",
        "currentPrice": "34,50 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30383600/30383600_0_MC/8840036941874_1748415938661.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Baby Turco 90Lı Islak Havlu",
        "category": "Bebek Ürünleri",
        "discountPercent": 40,
        "originalPrice": "54,95 TL",
        "currentPrice": "32,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30391921/30391921_0_MC/8842922852402_1661954507659.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mantar İstiridye 200 g",
        "category": "Meyve, Sebze",
        "discountPercent": 17,
        "originalPrice": "59,90 TL",
        "currentPrice": "49,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30096819/30096819_0_MC/8796976447538_1752758835042.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Yörüksüt Yarım Yağlı Süt 1 L",
        "category": "Süt Ürünleri",
        "discountPercent": 23,
        "originalPrice": "46,75 TL",
        "currentPrice": "35,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30149080/30149080_0_MC/8819307905074_1591612288067.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "İçim Şef 18 Yağlı Krema 200 Ml",
        "category": "Süt Ürünleri",
        "discountPercent": 20,
        "originalPrice": "49,95 TL",
        "currentPrice": "39,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30269365/30269365_0_MC/8816742629426_1741938386533.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Eker Ayran 1500 Ml",
        "category": "İçecekler",
        "discountPercent": 11,
        "originalPrice": "78,90 TL",
        "currentPrice": "69,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30000012/30000012_0_MC/8796296446002_1727685945458.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tadelle Sütlü Tablet Çikolata 60 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 19,
        "originalPrice": "63,00 TL",
        "currentPrice": "51,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30464237/30464237_0_MC/8859434516530_1709819337501.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Selpak Havlu Dev Rulo Tekli",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "66,95 TL",
        "currentPrice": "33,48 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30383165/30383165_0_MC/8839883554866_1646378219131.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Çipura 300400 g",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 7,
        "originalPrice": "429,00 TL",
        "currentPrice": "399,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30171455/30171455_0_MC/8803831447602_1705666138638.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Dana Kuşbaşı Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 10,
        "originalPrice": "799,90 TL",
        "currentPrice": "719,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30069289/30069289_0_MC/8796739797042_1705921453081.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tadelle Sütlü Fındıklı Tablet Çikolata 30 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 21,
        "originalPrice": "34,00 TL",
        "currentPrice": "27,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30464235/30464235_0_MC/8859434450994_1709819337372.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Uno Premium Çok Tahıllı Ekmek 400 g",
        "category": "Fırın",
        "discountPercent": 14,
        "originalPrice": "70,00 TL",
        "currentPrice": "59,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30481968/30481968_0_MC/8865238057010_1737009075265.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Balparmak Yayla Ve Ova Çiçek Balı 850 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 40,
        "originalPrice": "599,90 TL",
        "currentPrice": "359,94 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30152186/30152186_0_MC/8797210476594_1656330345179.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tadelle Sütlü Tablet Çikolata 30 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 22,
        "originalPrice": "32,00 TL",
        "currentPrice": "25,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30464233/30464233_0_MC/8859434385458_1709819337164.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Muratbey Dilimli Taze Kaşar 1000 g",
        "category": "Süt Ürünleri",
        "discountPercent": 43,
        "originalPrice": "699,95 TL",
        "currentPrice": "399,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30500801/30500801_0_MC/8871256948786_1764575820217.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Banvit Kalçalı But Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 19,
        "originalPrice": "98,90 TL",
        "currentPrice": "79,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30082753/30082753_0_MC/8796833710130_1731565422153.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sek Hazır Salep 1 Litre",
        "category": "İçecekler",
        "discountPercent": 11,
        "originalPrice": "95,00 TL",
        "currentPrice": "84,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30098562/30098562_0_MC/8812053037106_1729061232215.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Danone Bitkisel Yağlı Krema 200 ml",
        "category": "Süt Ürünleri",
        "discountPercent": 18,
        "originalPrice": "28,00 TL",
        "currentPrice": "22,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30470715/30470715_0_MC/8860960849970_1719408558326.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tadelle Sütlü Fındıklı Tablet Çikolata 60 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 19,
        "originalPrice": "67,00 TL",
        "currentPrice": "54,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30464239/30464239_0_MC/8859434582066_1709819337631.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Milka Kakaolu Fındık Kreması 350 g",
        "category": "Süt Ürünleri",
        "discountPercent": 50,
        "originalPrice": "239,90 TL",
        "currentPrice": "119,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30477934/30477934_0_MC/8863309889586_1727329141564.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Lezita Derili Tabaklı But Pirzola Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 7,
        "originalPrice": "117,90 TL",
        "currentPrice": "109,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30064283/30064283_0_MC/8796720300082_1577687879976.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tadelle Sütlü Antep Fıstıklı Tablet Çikolata 60 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 20,
        "originalPrice": "85,00 TL",
        "currentPrice": "68,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30464710/30464710_0_MC/8859434614834_1709819337699.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Lezita Tabaklı Izgara Üst Kanat Kg",
        "category": "Et, Tavuk, Balık",
        "discountPercent": 5,
        "originalPrice": "167,90 TL",
        "currentPrice": "159,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30064219/30064219_0_MC/8796720070706_1577687879187.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "CocaCola Zero Sugar 15 L Pet",
        "category": "İçecekler",
        "discountPercent": 10,
        "originalPrice": "70,00 TL",
        "currentPrice": "63,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30013803/30013803_0_MC/8796369780786_1676637318679.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Peros Yasemin Konsantre Yumuşatıcı 960 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 46,
        "originalPrice": "129,95 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30483418/30483418_0_MC/8869189255218_1756727510525.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Öncü Domates Salça 830 G",
        "category": "Temel Gıda",
        "discountPercent": 22,
        "originalPrice": "89,90 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30060831/30060831_0_MC/8796680814642_1674473203959.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Sleepy Pine Yüzey Temizleme Havlusu Okyanus Ferahlığı 100lü",
        "category": "Temizlik Ürünleri",
        "discountPercent": 48,
        "originalPrice": "134,95 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30500095/30500095_0_MC/8870940016690_1762508516745.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Ülker Dido Sütlü Çikolatalı Gofret 35 Gr",
        "category": "Atıştırmalık",
        "discountPercent": 18,
        "originalPrice": "25,50 TL",
        "currentPrice": "20,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30079458/30079458_0_MC/8796825026610_1611126317887.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Olgunlaştırılmış Beyaz Peynir Dilimli 3x200 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 12,
        "originalPrice": "244,90 TL",
        "currentPrice": "215,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30389446/30389446_0_MC/8841220948018_1651213347648.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Tikveşli  18 Yağlı Krema 200 Ml",
        "category": "Süt Ürünleri",
        "discountPercent": 23,
        "originalPrice": "54,50 TL",
        "currentPrice": "41,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30306830/30306830_0_MC/8830010064946_1617708337620.png",
        "source": "CarrefourSA"
    },
    {
        "name": "Eker Kaymaksız Yoğurt 2000 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 15,
        "originalPrice": "141,95 TL",
        "currentPrice": "119,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30140704/30140704_0_MC/8797204250674_1499978449510.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Solo Bambu Tuvalet Kağıdı 40lı",
        "category": "Temizlik Ürünleri",
        "discountPercent": 47,
        "originalPrice": "472,90 TL",
        "currentPrice": "249,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30431002/30431002_0_MC/8854505127986_1694066120258.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "İçim Şef 35 Yağlı Krema 200 Ml",
        "category": "Süt Ürünleri",
        "discountPercent": 17,
        "originalPrice": "72,50 TL",
        "currentPrice": "59,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30094126/30094126_0_MC/8796959932466_1741938386489.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Barilla Penne Rigate Kalem Makarna 500 g",
        "category": "Temel Gıda",
        "discountPercent": 25,
        "originalPrice": "52,95 TL",
        "currentPrice": "39,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30023807/30023807_0_MC/8796442755122_1712211318542.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Selpak Dev Rulo 2li",
        "category": "Temizlik Ürünleri",
        "discountPercent": 50,
        "originalPrice": "127,50 TL",
        "currentPrice": "63,75 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30364386/30364386_0_MC/8838047301682_1638863262465.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Uno Denge Tam BuğdaylıÇiya Tohumlu Ekmek 400 g",
        "category": "Fırın",
        "discountPercent": 14,
        "originalPrice": "70,00 TL",
        "currentPrice": "59,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30482350/30482350_0_MC/8865238188082_1737009075624.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Anavarza Süzme Çiçek Balı 450g",
        "category": "Süt Ürünleri",
        "discountPercent": 40,
        "originalPrice": "299,90 TL",
        "currentPrice": "179,94 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30195607/30195607_0_MC/8804879990834_1708944701526.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Yarım Yağlı Süt 1 L",
        "category": "Süt Ürünleri",
        "discountPercent": 11,
        "originalPrice": "31,00 TL",
        "currentPrice": "27,70 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30468087/30468087_0_MC/8861542907954_1721888144963.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Carrefour Eco Planet Tuvalet Kağıdı 32li",
        "category": "Temizlik Ürünleri",
        "discountPercent": 40,
        "originalPrice": "215,00 TL",
        "currentPrice": "129,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30456713/30456713_0_MC/8857087901746_1700224238842.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Peros Amber Konsantre Yumuşatıcı 960 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 46,
        "originalPrice": "129,95 TL",
        "currentPrice": "69,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30483419/30483419_0_MC/8869189287986_1756727510573.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Hasata Gönen Baldo Pirinç 1 kg",
        "category": "Temel Gıda",
        "discountPercent": 27,
        "originalPrice": "164,95 TL",
        "currentPrice": "119,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30470310/30470310_0_MC/8860313747506_1715259219253.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Zeytin İskelesi Naturel Sızma Zeytinyağı 2 Lt",
        "category": "Temel Gıda",
        "discountPercent": 25,
        "originalPrice": "999,90 TL",
        "currentPrice": "749,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30084467/30084467_0_MC/8796845080626_1627295792410.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Molfix Islak Havlu Bebe Losyonlu 3x60 Adet",
        "category": "Bebek Ürünleri",
        "discountPercent": 20,
        "originalPrice": "119,95 TL",
        "currentPrice": "95,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30094857/30094857_0_MC/8796935225394_1690186823036.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Muratbey Taze Kaşar Peyniri 500 Gr",
        "category": "Süt Ürünleri",
        "discountPercent": 23,
        "originalPrice": "321,90 TL",
        "currentPrice": "249,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30391272/30391272_0_MC/8842067050546_1756903850943.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Olala Tiramisu 45 g",
        "category": "Atıştırmalık",
        "discountPercent": 25,
        "originalPrice": "20,00 TL",
        "currentPrice": "14,95 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30456968/30456968_0_MC/8858999881778_1709120324444.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Peros Ultra Kıvamlı Bahar Ferahlığı Çamaşır Suyu 750 ml",
        "category": "Temizlik Ürünleri",
        "discountPercent": 38,
        "originalPrice": "55,90 TL",
        "currentPrice": "34,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30068111/30068111_0_MC/8796732719154_1607689889273.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Master Potato Sogan  Ekşi Kremalı Cips 160 g",
        "category": "Atıştırmalık",
        "discountPercent": 27,
        "originalPrice": "110,00 TL",
        "currentPrice": "80,00 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30428685/30428685_0_MC/8852630569010_1689238518726.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Reis Pilavlık Bulgur 1 Kg",
        "category": "Temel Gıda",
        "discountPercent": 29,
        "originalPrice": "69,95 TL",
        "currentPrice": "49,90 TL",
        "image": "https://reimg-carrefour.mncdn.com/mnresize/96/96/productimage/30063300/30063300_0_MC/8796698148914_1555072116405.jpg",
        "source": "CarrefourSA"
    },
    {
        "name": "Mabel Marseille Şeftali Sepeti Duş Jeli 750 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370095/34370095_1-89d5d1.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Caramel Latte Premium Kahve Karışımı 23 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252558/3252558_1-abd651.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Cappuccino Premium Kahve Karışımı 18 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252561/3252561_1-35aa00.jpg",
        "source": "Migros"
    },
    {
        "name": "Master Nut Kabuklu Antep Fıstığı 140 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08079833/8079833_1-36aea7.jpg",
        "source": "Migros"
    },
    {
        "name": "Lipton Ice Tea Mango Aromalı Soğuk Çay Pet 1,5 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08059593/08059593_1-58b108.jpg",
        "source": "Migros"
    },
    {
        "name": "Torku Banada Kakaolu Fındık Kreması 700 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07155834/07155834_1-71beb3.jpg",
        "source": "Migros"
    },
    {
        "name": "Doğuş Rize Çay 1 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03111651/03111651-3769ca.jpg",
        "source": "Migros"
    },
    {
        "name": "Sırma Maden Suyu 6 x 200 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08040900/8040900-f2d38f.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka With Oreo Cookies 92 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040187/07040187-d721ed.jpg",
        "source": "Migros"
    },
    {
        "name": "Ülker Olala Sufle Frambuazlı 70 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/05106699/05106699-45e1b6.jpg",
        "source": "Migros"
    },
    {
        "name": "Koroplast Dev Ekonomi Buzdolabı Poşeti (3+1) Orta 120'li",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200479/31200479_1-8e79b8.jpg",
        "source": "Migros"
    },
    {
        "name": "Banvit Piliç Pirzola Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/46040145/46040145_1-4e02a8.jpg",
        "source": "Migros"
    },
    {
        "name": "Klen Hauss Mikrofiber Havlu Paspas",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200242/31200242_1-1a273a.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Oreo Sandwich Çilekli 92 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07030614/07030614-ea51e0.jpg",
        "source": "Migros"
    },
    {
        "name": "Finish Ultimate Hepsi 1 Arada 40 Tablet 516 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30980590/30980590-e21970.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Oreo Choco Sütlü Çikolata Kaplı Bisküvi Parçaları 100G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/7045245/7045245-42c665.jpg",
        "source": "Migros"
    },
    {
        "name": "Koroplast Pişirme Kağıdı Hazır Kesilmiş 16'lı",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200343/31200343_1-199777.jpg",
        "source": "Migros"
    },
    {
        "name": "Ülker Olala Sufle Kek 70 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07019946/07019946-d6a67c.jpg",
        "source": "Migros"
    },
    {
        "name": "Gol Sütlü Çikolata Kaplı Fındık Draje 125 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07031316/07031316_1-b47302.jpg",
        "source": "Migros"
    },
    {
        "name": "Ülker Çizi Peynirli Kraker 4'lü 280 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07017083/07017083_1-4994a3.jpg",
        "source": "Migros"
    },
    {
        "name": "Lipton Ice Tea Şeftali Aromalı Soğuk Çay Pet 1,5 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08059596/08059596_1-42b844.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Fındıklı Çikolata 80 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040653/07040653-7f6071.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Vanilla Latte Premium Kahve Karışımı 21.5 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252559/3252559_1-bc177e.jpg",
        "source": "Migros"
    },
    {
        "name": "Beypiliç Pirzola Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/13019037/13019037-a8dc7d.jpg",
        "source": "Migros"
    },
    {
        "name": "Çerezos Fox Dev Boy Fıstıklı Mısır Çerezi 150 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/05089546/05089546-d8cebf.jpg",
        "source": "Migros"
    },
    {
        "name": "Erşan Vakumlu Kangal Sucuk 250 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/14209214/14209214_1-8c1378.jpg",
        "source": "Migros"
    },
    {
        "name": "Superfresh Kıymalı Pelmeni Mantı 400 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/17555466/17555466_1-292692.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Oreo White Tablet 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040157/07040157-b17fa7.jpg",
        "source": "Migros"
    },
    {
        "name": "Türk Somonu Bütün Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/18990473/18990473-cd93fc.jpg",
        "source": "Migros"
    },
    {
        "name": "Koroplast Dev Ekonomi Buzdolabı Poşeti (3+1) Küçük 160'lı",
        "category": "İndirimli Ürünler",
        "discountPercent": 30,
        "originalPrice": "114,95 TL",
        "currentPrice": "79,95 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200478/31200478_1-f03b0f.jpg",
        "source": "Migros"
    },
    {
        "name": "Türk Şeker Kristal Toz Şeker 5 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03310007/03310007-6b3d0c.jpg",
        "source": "Migros"
    },
    {
        "name": "Dana Yemeklik Kaburga Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/25010766/25010766-62a5d4.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks White Mocha Kahve Karışımı 24 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252563/3252563_1-7ea603.jpg",
        "source": "Migros"
    },
    {
        "name": "Tahsildaroğlu Dilimli Klasik İnek Beyaz Peynir 450 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/10019232/10019232-0e439b.jpg",
        "source": "Migros"
    },
    {
        "name": "Kuzu Külbastı Kg (But Eti, Kemiksiz, Dilimli)",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/24010026/24010026-f5874e.jpg",
        "source": "Migros"
    },
    {
        "name": "Uzman Kasap Klasik Köfte 320 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/25030156/25030156-a45e3f.jpg",
        "source": "Migros"
    },
    {
        "name": "Lipton Ice Tea Limon Aromalı Soğuk Çay Pet 1,5 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08059595/08059595_1-d35a1d.jpg",
        "source": "Migros"
    },
    {
        "name": "Uzman Kasap Dana Yürek Kuşbaşı 500 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/26010107/26010107_1-334d71.jpg",
        "source": "Migros"
    },
    {
        "name": "Mabel Marseille Serin Sular Duş Jeli 750 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370096/34370096_1-cc4210.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Oreolu Çikolata 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07049998/07049998-ac9dd5.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Üzümlü Fındıklı Çikolata 80 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/7040654/7040654-981116.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Happy Cow Tablet 90 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07045219/07045219_1-909355.jpg",
        "source": "Migros"
    },
    {
        "name": "Gedik Tabaklı Piliç Pirzola Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/13010186/13010186_1-a44928.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Hazelnut Mocha 23 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03220082/03220082_1-8b9be0.jpg",
        "source": "Migros"
    },
    {
        "name": "Lipton Ice Tea Karpuz ve Nane Aromalı Soğuk Çay Pet 1,5 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08059715/08059715_1-cb06ef.jpg",
        "source": "Migros"
    },
    {
        "name": "Uzman Kasap Piliç Pirzola Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/13000264/13000264_1-1c90bf.jpg",
        "source": "Migros"
    },
    {
        "name": "Omo Active Renkliler ve Beyazlar 7.5 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30130512/30130512-2e99c3.jpg",
        "source": "Migros"
    },
    {
        "name": "Koroplast Dev Ekonomi Buzdolabı Poşeti (3+1) Büyük 80'li",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200480/31200480_1-899fb4.jpg",
        "source": "Migros"
    },
    {
        "name": "P.E. 810 Klasik İnek Beyaz Peyniri Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/10019090/10019090-a4980c.jpg",
        "source": "Migros"
    },
    {
        "name": "Tahsildaroğlu Klasik İnek Beyaz Peyniri 500 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/10019233/10019233-aa9e99.png",
        "source": "Migros"
    },
    {
        "name": "Milka Çilekli Yoğurtlu Çikolata 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040658/07040658-514585.jpg",
        "source": "Migros"
    },
    {
        "name": "Kellogg's Granola Karışık Meyveli 340 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/05099203/05099203_1-e6e766.jpeg",
        "source": "Migros"
    },
    {
        "name": "Milka Sütlü Çikolata 80 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040651/07040651-262368.jpg",
        "source": "Migros"
    },
    {
        "name": "Mabel Marseille Şakayık Buketi Duş Jeli 750 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370094/34370094_1-f739d3.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Caffe Latte Premium Kahve Karışımı 18 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252557/3252557_1-944beb.jpg",
        "source": "Migros"
    },
    {
        "name": "Lipton Ice Tea Yeşil Çay Pet 1,5 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/08059594/08059594_1-4f2ad0.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Beyaz Çikolata 80 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040655/7040655-2ecbc0.jpg",
        "source": "Migros"
    },
    {
        "name": "Starbucks Caffe Mocha Premium Kahve Karışımı 22 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03252560/3252560_1-2e267c.jpg",
        "source": "Migros"
    },
    {
        "name": "Milka Çikolata Rüyası 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/7040550/7040550-1ae8ef.jpg",
        "source": "Migros"
    },
    {
        "name": "NIVEA Creme Yoğun Nemlendirici El ve Vücut Bakım Kremi 150ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "189,95 TL",
        "currentPrice": "37,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/35310403/35310403_1-bd10b2.jpg",
        "source": "Migros"
    },
    {
        "name": "Yudum Ayçiçekyağı 5 L (Köşeli Pet)",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/04110087/4110087_1-fe51fd.jpg",
        "source": "Migros"
    },
    {
        "name": "Sofia Tuvalet Kağıdı 32'li",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31010088/31010088-7f9b90.jpg",
        "source": "Migros"
    },
    {
        "name": "Tamek Domates Salçası 700 G Cam",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/09010295/09010295_1-e2b430.jpg",
        "source": "Migros"
    },
    {
        "name": "Ananas Adet",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/27501003/-ananas-adet-c1fa49.jpg",
        "source": "Migros"
    },
    {
        "name": "Nutella Kakaolu Fındık Kreması 400 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07155050/7155050-ccf08f.png",
        "source": "Migros"
    },
    {
        "name": "Eti Finger Bisküvi 900 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07010026/eti-finger-biskuvi-900-gr-9267aa.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Power 5 Etki Limon 1.306 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30611242/30611242_1-0b9860.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Sıvı Bulaşık Deterjanı 4kg Limon",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30619752/30619752-51d608.jpg",
        "source": "Migros"
    },
    {
        "name": "Kinder Joy Kızlara Özel 20 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07043435/07043435-dc3761.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Excellence Duo Jel 900 Ml (50 Yıkama) Yağ Çözücü",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30980513/30980513-70231e.jpg",
        "source": "Migros"
    },
    {
        "name": "Master Nut Fıstık Ezmeli Ballı Mısır Cipsi 150 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/05080060/05080060-9d785f.jpeg",
        "source": "Migros"
    },
    {
        "name": "Pril Adana Portakal Kokulu Bulaşık Deterjanı 653 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30619791/30619791-1fefbb.jpg",
        "source": "Migros"
    },
    {
        "name": "Koroplast Küçük Boy Çöp Torbası 30'lu",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31200078/31200078-4eaae4.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Losyon Aloe Vera 1.405 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30611249/30611249_1-30c74a.jpg",
        "source": "Migros"
    },
    {
        "name": "Kellogg's Granola Klasik 340 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/05099201/05099201_1-a268e0.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Duş Jeli Vanilya Sütü 650 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34379329/34379329_yan-2147c6.jpg",
        "source": "Migros"
    },
    {
        "name": "Kinder Joy Erkeklere Özel 20 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07043436/7043436_1-6cc03f.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Duş Jeli Akdeniz Çileği 650 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34379328/34379328_yan-2ab89c.jpg",
        "source": "Migros"
    },
    {
        "name": "Pronto Ahşap Yüzey Temizleyici Klasik 750ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30712701/30712701-3591a1.jpg",
        "source": "Migros"
    },
    {
        "name": "Superfresh Pizza King 4'lü 780 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/17555643/17555643-99e61a.jpg",
        "source": "Migros"
    },
    {
        "name": "Pınar Burger 545 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/17400930/17400930-efbb8b.jpg",
        "source": "Migros"
    },
    {
        "name": "Kocatepe 1949 Türk Kahvesi 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03212017/03212017_1-a7c9c0.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Bulaşık Makinesi Tuz 2 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30441897/30441897-57ad1f.jpg",
        "source": "Migros"
    },
    {
        "name": "Toblerone Bitter Çikolata 100 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07040812/07040812_1-5ac504.jpg",
        "source": "Migros"
    },
    {
        "name": "Karali Premium Filiz Çay 1 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/03118425/03118425-31abca.jpg",
        "source": "Migros"
    },
    {
        "name": "Torku Tam Çikolatam Bisküvi 249 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/07010182/07010182-d6d413.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Amasya Elması Kokulu Bulaşık Deterjanı 1.306 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30619794/30619794_1-641fbe.jpg",
        "source": "Migros"
    },
    {
        "name": "Rotring Visuclick Versatil, 0.7 Uçlu Kalem + 2B uç hediye, Canlı renkli kalem",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/37034441/37034441-fbfb2f.jpg",
        "source": "Migros"
    },
    {
        "name": "Pınar Gurme Dana Burger Extra 240 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/25030337/25030337_1-a94eb6.jpg",
        "source": "Migros"
    },
    {
        "name": "Pronto Ahşap Temizleyici Portakal Fırsat Paketi 2x750 ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 80,
        "originalPrice": "459,95 TL",
        "currentPrice": "91,99 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31315209/31315209-c3d476.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Bulaşık Makinesi Temizleyicisi 250 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30431201/30431201-1a5e74.jpg",
        "source": "Migros"
    },
    {
        "name": "Nar Toz Şeker 5 Kg",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/46023235/46023235-d48ae2.jpg",
        "source": "Migros"
    },
    {
        "name": "Arzum AR2007 Sultane Izgara ve Tost Makinesi",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/39025976/39025976-627a04.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Duş Jeli Beyaz Şeftali & Nektarin 650Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34379330/34379330_yan-c9b414.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Mandalina ve Limon Duş Jeli 400 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370014/34370014_yan-f19a7e.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Lavanta Balı Duş Jeli 400 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370015/34370015_yan-346d02.jpg",
        "source": "Migros"
    },
    {
        "name": "Arko Men Tıraş Sabunu 75 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34181002/arko-kremli-berber-tiras-sabunu-75-gr-cfa252.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Frambuaz ve Şakayık Duş Jeli 400 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34370026/34370026_yan-908e8e.jpg",
        "source": "Migros"
    },
    {
        "name": "Pınar Gurme Burger 450 G",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/17401054/17401054_1-e1419f.jpg",
        "source": "Migros"
    },
    {
        "name": "Le Petit Marseillais Men Ardıç Ağacı ve Füjer Duş Jeli 400 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/34110413/34110413_yan-86eaee.jpg",
        "source": "Migros"
    },
    {
        "name": "Bic Stripes Kuru Boya Kalemi 24'lü",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/37033958/37033958-a88418.jpg",
        "source": "Migros"
    },
    {
        "name": "Yumoş Çamaşır Yumuşatıcısı Bahar Tazeliği 5 LT 50 Yıkama",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30581051/30581051-3d3a66.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Power 5 Etki Limon 653 Ml",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30611201/30611201-1b02ae.jpg",
        "source": "Migros"
    },
    {
        "name": "Ernet Sirkeli Çok Amaçlı Temizleyici 2 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/31310060/31310060-e3e02e.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Sıvı Bulaşık Deterjanı 4kg Elma",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30619753/30619753-eb90c5.jpg",
        "source": "Migros"
    },
    {
        "name": "Pril Adana Portakalı Kokulu Bulaşık Deterjanı 1.306 L",
        "category": "İndirimli Ürünler",
        "discountPercent": 0,
        "originalPrice": "199,95 TL",
        "currentPrice": "799,80 TL",
        "image": "https://images.migrosone.com/sanalmarket/product/30619795/30619795_1-1a143d.jpg",
        "source": "Migros"
    }
];


// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const refreshBtn = document.getElementById('refreshBtn');
const lastUpdateEl = document.getElementById('lastUpdate');

const sortSelect = document.getElementById('sortSelect');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

function setupEventListeners() {
    refreshBtn.addEventListener('click', () => {
        loadProducts();
    });

    sortSelect.addEventListener('change', () => {
        const activeCategoryBtn = document.querySelector('.filter-btn.active');
        const currentCategory = activeCategoryBtn ? activeCategoryBtn.dataset.category : 'Tümü';

        // Find current products list (global or filtered)
        if (window.loadedProducts) { // We'll store loaded products globally
            const activeStoreBtn = document.querySelector('.nav-btn.active');
            const currentStore = activeStoreBtn ? activeStoreBtn.dataset.store : 'a101';
            filterAndSortProducts(window.loadedProducts, currentCategory, sortSelect.value, currentStore);
        }
    });

    // Store Navigation
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.disabled) return;

            // Update active state
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedStore = btn.dataset.store;

            // Reset category to 'Tümü' when switching stores
            const filtersContainer = document.getElementById('categoryFilters');
            if (filtersContainer) {
                filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                filtersContainer.querySelector('[data-category="Tümü"]')?.classList.add('active');
            }

            if (window.loadedProducts) {
                // Re-setup categories based on available products for this store
                const storeProducts = window.loadedProducts.filter(p => {
                    const source = (p.source || 'A101').toLowerCase();
                    return source === selectedStore || (selectedStore === 'a101' && !p.source);
                });

                setupCategories(storeProducts);
                filterAndSortProducts(window.loadedProducts, 'Tümü', sortSelect.value, selectedStore);
            }
        });
    });
}

// Load products
async function loadProducts() {
    showLoading();

    // Simulate API delay
    await delay(1000);

    try {
        const products = await fetchProducts();

        if (products && products.length > 0) {
            window.loadedProducts = products; // Store for sorting/filtering

            // Setup initial view for A101
            const initialStore = 'a101';
            const storeProducts = products.filter(p => {
                const source = (p.source || 'A101').toLowerCase();
                return source === initialStore;
            });

            setupCategories(storeProducts);
            // Initial render with standard sort
            filterAndSortProducts(products, 'Tümü', 'standard', initialStore);
            updateLastUpdate();
        } else {
            showError();
        }
    } catch (error) {
        console.error('Error loading products:', error);
        showError();
    }
}

// Category setup
function setupCategories(products) {
    const filtersContainer = document.getElementById('categoryFilters');
    if (!filtersContainer) return;

    // Extract unique categories
    const categories = ['Tümü', ...new Set(products.map(p => p.category || 'Diğer'))];

    filtersContainer.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'Tümü' ? 'active' : ''}" data-category="${cat}">
            ${cat}
        </button>
    `).join('');

    // Add click listeners
    filtersContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Filter and sort
            const selectedCategory = e.target.dataset.category;
            const activeStoreBtn = document.querySelector('.nav-btn.active');
            const currentStore = activeStoreBtn ? activeStoreBtn.dataset.store : 'a101';

            filterAndSortProducts(products, selectedCategory, sortSelect.value, currentStore);
        });
    });
}

// Filter and Sort function
function filterAndSortProducts(products, category, sortType, store = null) {
    // Determine store if not provided
    if (!store) {
        const activeStoreBtn = document.querySelector('.nav-btn.active');
        store = activeStoreBtn ? activeStoreBtn.dataset.store : 'a101';
    }

    // 0. Filter by Store
    let filtered = products.filter(p => {
        const pSource = (p.source || 'A101').toLowerCase();
        // A101 might be implicit if source is missing
        if (store === 'a101') return pSource === 'a101';
        return pSource === store;
    });

    // 1. Filter by Category
    if (category !== 'Tümü') {
        filtered = filtered.filter(p => (p.category || 'Diğer') === category);
    }

    // 2. Sort
    switch (sortType) {
        case 'discount-desc':
            filtered.sort((a, b) => b.discountPercent - a.discountPercent);
            break;
        case 'price-asc':
            filtered.sort((a, b) => parseFloat(a.currentPrice.replace('.', '').replace(',', '.')) - parseFloat(b.currentPrice.replace('.', '').replace(',', '.')));
            break;
        case 'price-desc':
            filtered.sort((a, b) => parseFloat(b.currentPrice.replace('.', '').replace(',', '.')) - parseFloat(a.currentPrice.replace('.', '').replace(',', '.')));
            break;
        case 'standard':
        default:
            // Default order (usually as received from API)
            break;
    }

    renderProducts(filtered);
}

// Fetch products (mock - in real scenario, this would call a backend API)
async function fetchProducts() {
    // TODO: Replace with actual API call to backend that scrapes A101
    // For now, return sample data
    return a101Products;
}

// Render products to grid
function renderProducts(products) {
    hideLoading();
    hideError();

    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');

    // Animate cards in
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Create product card HTML
function createProductCard(product) {
    const sourceClass = (product.source || 'A101') === 'CarrefourSA' ? 'source-carrefoursa' : 'source-a101';
    const sourceName = product.source || 'A101';

    return `
        <article class="product-card ${sourceClass}">
            <div class="source-badge">${sourceName}</div>
            <div class="discount-badge">%${product.discountPercent}</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" 
                     onerror="this.style.display='none'">
            </div>
            <div class="product-info">
                <h3 class="product-name" title="${product.name}">${product.name}</h3>
                <div class="product-prices">
                    <span class="current-price">${product.currentPrice} ₺</span>
                    <span class="original-price">${product.originalPrice} ₺</span>
                </div>
            </div>
        </article>
    `;
}

// Update last update time
function updateLastUpdate() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit'
    });
    lastUpdateEl.textContent = `Son güncelleme: ${timeStr}`;
}

// Show/Hide states
function showLoading() {
    loadingState.style.display = 'flex';
    productsGrid.style.display = 'none';
    errorState.style.display = 'none';
    refreshBtn.classList.add('loading');
}

function hideLoading() {
    loadingState.style.display = 'none';
    productsGrid.style.display = 'grid';
    refreshBtn.classList.remove('loading');
}

function showError() {
    loadingState.style.display = 'none';
    productsGrid.style.display = 'none';
    errorState.style.display = 'flex';
    refreshBtn.classList.remove('loading');
}

function hideError() {
    errorState.style.display = 'none';
}

// Utility
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Future: Scraping function that would run on backend
// This is just a reference for the scraping logic
/*
async function scrapeA101Products() {
    // This would need to run on a Node.js backend due to CORS
    // Using Puppeteer or similar for dynamic content
    
    // Selectors based on A101 site structure:
    // Product container: .product-list-item or similar
    // Product name: .product-name, .name, or h3 inside product card
    // Current price: .current-price, .discounted-price
    // Original price: .old-price, .original-price
    // Discount: .discount-badge, .discount-percent
    // Image: .product-image img, .image img
    
    // Example with Puppeteer:
    // const browser = await puppeteer.launch();
    // const page = await browser.newPage();
    // await page.goto('https://www.a101.com.tr/kapida/haftanin-yildizlari');
    // const products = await page.evaluate(() => {
    //     return Array.from(document.querySelectorAll('.product-item')).map(el => ({
    //         name: el.querySelector('.name')?.textContent,
    //         currentPrice: el.querySelector('.current')?.textContent,
    //         originalPrice: el.querySelector('.old')?.textContent,
    //         discountPercent: el.querySelector('.discount')?.textContent,
    //         image: el.querySelector('img')?.src
    //     }));
    // });
    // await browser.close();
    // return products;
}
*/
