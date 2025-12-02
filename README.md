# ☕ Hydra Roastery  
### Modern, Responsive ve Marka Odaklı Web Tasarım & E-Ticaret Arayüzü Projesi

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **“Eğitimden Üretime”** felsefesiyle geliştirilen, nitelikli kahve kültürünü dijital ortama taşıyan premium bir web projesi.

---

## 📝 Proje Hakkında

**Hydra Roastery**, Kocaeli Üniversitesi *Bilişim Sistemleri Mühendisliği – Web Tasarımı* dersi kapsamında geliştirilmiş, tamamen **responsive**, e-ticaret işlevleri ve marka kimliği barındıran profesyonel bir web sitesidir.  

Proje;  
- Kurumsal marka tasarımı  
- Ürün tanıtım ve e-ticaret sayfaları  
- Hizmet tanıtım alanları  
- Blog platformu  
- Front-end admin paneli  
içeren çok sayfalı bir web uygulamasıdır.

Bu proje *yalnızca front-end* mantığıyla çalışır. Backend veya veritabanı bulunmamaktadır.

---

## 📦 Kullanılan Şablon ve Yapılan Özelleştirmeler

Bu proje başlangıç olarak **Bruin HTML Template** kullanılarak geliştirilmiştir.  
Ancak template sadece bir iskelet olarak ele alınmış; tüm içerik, tasarım ve sayfa yapıları **tamamen yeniden düzenlenmiştir.**

### ✔️ Yapılan Özelleştirmeler (Tam Liste)

- **Renk paleti tamamen değiştirildi.**  
  Hydra Roastery için özel mor (`#976986`) ve pastel pembe (`#ccadc1`) teması uygulanmıştır.

- **Tüm yazılı içerikler yeniden yazıldı.**  
  Hakkımızda, Misyon, Hizmetler, Ürün Açıklamaları, Blog Metinleri, Checkout açıklamaları…  
  Hiçbir template metni kullanılmadı.

- **Tüm görseller değiştirildi veya yeni eklendi.**

- **Yeni sayfalar oluşturuldu:**
  - Ürün detay sayfaları (6 adet)
  - Admin ürün ekleme sayfası  
  - Admin blog ekleme sayfası  
  - Mission sayfası  
  - Checkout / Thank You ekranları

- **Navigasyon yapısı ve sayfa düzenleri yeniden kurgulandı.**

- **Slider, modal, counter, menü fonksiyonları özelleştirildi.**

- **Kurumsal kimlik uygulandı:**  
  Logo, tipografi, renk sistemi ve içerik dili Hydra Roastery markasına özel olarak tasarlandı.

### 🎯 Sonuç  
Bruin Template yalnızca bir başlangıç iskeleti olarak alınmış,  
projenin geri kalan **tamamı özelleştirilmiştir** ve Hydra Roastery’ye özel bir hale getirilmiştir.

---

## ✨ Öne Çıkan Özellikler

### 🎨 Kullanıcı Arayüzü
- Premium, modern, minimalist tasarım  
- Mikro animasyonlar  
- Responsive grid sistemi  
- Marka uyumlu tipografi & ikonografi  
- Mobil-first tasarım yaklaşımı

### 🛒 E-Ticaret Arayüzü
- Ürün kategorileri (Espresso / Filtre / Signature / Ekipman)  
- Her ürün için özel detay sayfası  
- Sepet sayfası  
- Form odaklı checkout deneyimi  

### 📑 İçerik & Blog
- Blog listeleme sayfası  
- Modern kart yapısı  
- Kategori odaklı içerik

### 🧩 Teknik Bileşenler
- Admin panel (front-end demo)
- Modal pencereler (JS ile)
- Scroll-triggered counter animasyonları
- Google Maps embed ile iletişim sayfası

### 🧠 Kullanılan Teknolojiler
- HTML5
- CSS3, Flexbox, Grid
- Bootstrap 5
- JavaScript (ES6)
- Font Awesome
- Google Maps Embed
- PHP Template (form handling simülasyonu)

  

  ### 🚀 Kurulum & Çalıştırma
- Projeyi indirin:
```bash
git clone https://github.com/kullanici/hydra-roastery.git
```
- Proje klasörünü açın.
- index.html dosyasını açarak projeyi görüntüleyebilirsiniz.
- Backend olmadığından tüm işlemler front-end simülasyonudur.

---

## 📂 Proje Klasör Yapısı

```bash
hydra_roastery/
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── img/                     # Tüm görseller
│
├── fontawesome/             # İkon kütüphanesi
│
├── index.html               # Ana sayfa
├── about.html               # Hakkımızda
├── mission.html             # Marka hikayesi
│
├── services.html            # Hizmetler
├── services-bea.html        # Bean Processing
├── services-kavurma.html    # Kavurma
├── services-tadim.html      # Tadım
│
├── shop.html                # Mağaza (kategori + filtre)
├── shop-espresso.html
├── shop-filtre.html
├── shop-signature.html
├── shop-ekipmanlar.html
│
├── shop-details-berry.html
├── shop-details-colombia.html
├── shop-details-kenya.html
├── shop-details-midnight.html
├── shop-details-v60.html
│
├── cart.html                # Sepet
├── checkout.html            # Ödeme
├── thank-you.html           # Sipariş tamamlandı
│
├── blog.html                # Blog platformu
├── contact.html             # İletişim
│
├── admin.html               # Admin paneli
├── admin-product-add.html   # Ürün ekleme
├── admin-blog-add.html      # Blog ekleme
│
├── mail.php                 # Form simülasyonu
└── news-mail.php            # Newsletter simülasyonu
