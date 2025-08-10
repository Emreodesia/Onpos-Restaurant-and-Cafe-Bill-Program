# Restoran Adisyon Programı

Bu proje, Electron framework kullanılarak geliştirilmiş modern bir restoran adisyon programıdır. JavaScript, CSS ve Bootstrap teknolojileri kullanılarak masaüstü uygulaması olarak çalışır.

## Özellikler

- 🍽️ **Ürün Kategorileri**: Yemekler, İçecekler, Tatlılar, Salatalar
- 🔍 **Arama ve Filtreleme**: Ürün adına göre arama, kategoriye göre filtreleme
- 📝 **Adisyon Yönetimi**: Ürün ekleme, adet değiştirme, silme
- 💰 **Otomatik Hesaplama**: KDV dahil toplam hesaplama
- 💾 **Kaydetme**: Adisyonları JSON formatında kaydetme
- 🖨️ **Yazdırma**: Adisyonları metin dosyası olarak yazdırma
- ⏰ **Gerçek Zamanlı Saat**: Canlı saat göstergesi
- 🎨 **Modern Arayüz**: Bootstrap ile responsive tasarım

## Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükleyin:**
```bash
npm install
```

2. **Uygulamayı çalıştırın:**
```bash
npm start
```

3. **Exe dosyası oluşturun:**
```bash
npm run dist
```

## Kullanım

1. **Masa ve Garson Bilgileri**: Sağ panelde masa numarası ve garson adını girin
2. **Ürün Seçimi**: Sol panelden istediğiniz ürünü seçin
3. **Adet Belirleme**: Modal pencerede ürün adetini belirleyin
4. **Adisyon Yönetimi**: Sağ panelde ürünleri düzenleyebilir, silebilirsiniz
5. **Kaydetme/Yazdırma**: Adisyonu kaydedebilir veya yazdırabilirsiniz

## Dosya Yapısı

```
restoran-adisyon/
├── main.js              # Electron ana süreç
├── preload.js           # Preload script
├── index.html           # Ana HTML dosyası
├── styles.css           # CSS stilleri
├── script.js            # JavaScript fonksiyonları
├── package.json         # Proje konfigürasyonu
├── README.md           # Bu dosya
└── adisyonlar/         # Kaydedilen adisyonlar (otomatik oluşur)
```

## Teknolojiler

- **Electron**: Masaüstü uygulama framework'ü
- **HTML5**: Yapısal markup
- **CSS3**: Stil ve animasyonlar
- **JavaScript (ES6+)**: İnteraktif fonksiyonlar
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: İkonlar

## Özelleştirme

### Yeni Ürün Ekleme
`script.js` dosyasındaki `urunVeritabani` array'ine yeni ürünler ekleyebilirsiniz:

```javascript
{ id: 25, ad: "Yeni Ürün", fiyat: 50.00, kategori: "Yemekler" }
```

### KDV Oranı Değiştirme
`script.js` dosyasındaki `toplamHesapla()` fonksiyonunda KDV oranını değiştirebilirsiniz:

```javascript
const kdv = araToplam * 0.18; // %18 KDV
```

## Lisans

MIT License

## Geliştirici

Bu proje eğitim amaçlı geliştirilmiştir. 