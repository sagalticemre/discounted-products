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
        // Ideally we should store current filtered products in a variable, but we can re-filter
        if (window.loadedProducts) { // We'll store loaded products globally
            filterAndSortProducts(window.loadedProducts, currentCategory, sortSelect.value);
        }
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
            setupCategories(products);
            // Initial render with standard sort
            filterAndSortProducts(products, 'Tümü', 'standard');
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
            filterAndSortProducts(products, selectedCategory, sortSelect.value);
        });
    });
}

// Filter and Sort function
function filterAndSortProducts(products, category, sortType) {
    // 1. Filter
    let filtered = category === 'Tümü'
        ? [...products]
        : products.filter(p => (p.category || 'Diğer') === category);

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
    return `
        <article class="product-card">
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
