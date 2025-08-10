// Global değişkenler
let kategoriler = [];
let urunler = [];
let silinecekKategoriId = null;

// Sayfa yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    console.log('Menü yönetimi sayfası yüklendi');
    
    // Mevcut verileri yükle
    verileriYukle();
    
    // Sayfa animasyonu
    document.body.classList.add('fade-in-up');
});

// Verileri yükle (localStorage'dan)
function verileriYukle() {
    // Kategorileri yükle
    const kayitliKategoriler = localStorage.getItem('kategoriler');
    if (kayitliKategoriler) {
        kategoriler = JSON.parse(kayitliKategoriler);
    } else {
        // Varsayılan kategoriler
        kategoriler = [
            { id: 1, ad: 'Ana Yemekler' },
            { id: 2, ad: 'İçecekler' },
            { id: 3, ad: 'Tatlılar' },
            { id: 4, ad: 'Salatalar' }
        ];
        localStorage.setItem('kategoriler', JSON.stringify(kategoriler));
    }
    
    // Ürünleri yükle
    const kayitliUrunler = localStorage.getItem('urunler');
    if (kayitliUrunler) {
        urunler = JSON.parse(kayitliUrunler);
    } else {
        // Varsayılan ürünler
        urunler = [
            { id: 1, ad: 'Döner', kategori: 'Ana Yemekler', fiyat: 25.00, aciklama: 'Tavuk döner' },
            { id: 2, ad: 'Kola', kategori: 'İçecekler', fiyat: 8.00, aciklama: 'Soğuk içecek' },
            { id: 3, ad: 'Baklava', kategori: 'Tatlılar', fiyat: 15.00, aciklama: 'Geleneksel tatlı' },
            { id: 4, ad: 'Çoban Salata', kategori: 'Salatalar', fiyat: 12.00, aciklama: 'Taze sebzeler' }
        ];
        localStorage.setItem('urunler', JSON.stringify(urunler));
    }
    
    // Arayüzü güncelle
    kategorileriGoster();
    urunleriGoster();
    kategoriSelectleriniGuncelle();
}

// Kategorileri göster
function kategorileriGoster() {
    const kategorilerListesi = document.getElementById('kategorilerListesi');
    kategorilerListesi.innerHTML = '';
    
    kategoriler.forEach(kategori => {
        const kategoriItem = document.createElement('div');
        kategoriItem.className = 'list-group-item d-flex justify-content-between align-items-center';
        kategoriItem.innerHTML = `
            <span>
                <i class="fas fa-tag me-2"></i>${kategori.ad}
                <span class="badge bg-secondary ms-2">${urunler.filter(u => u.kategori === kategori.ad).length} ürün</span>
            </span>
            <div>
                <button class="btn btn-sm btn-outline-danger" onclick="kategoriSil(${kategori.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        kategorilerListesi.appendChild(kategoriItem);
    });
}

// Ürünleri göster
function urunleriGoster(filtreliUrunler = null) {
    const urunlerTablosu = document.getElementById('urunlerTablosu');
    const urunSayisi = document.getElementById('urunSayisi');
    const gosterilecekUrunler = filtreliUrunler || urunler;
    
    urunlerTablosu.innerHTML = '';
    urunSayisi.textContent = `${gosterilecekUrunler.length} Ürün`;
    
    if (gosterilecekUrunler.length === 0) {
        urunlerTablosu.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    <i class="fas fa-search fa-2x mb-3"></i><br>
                    Ürün bulunamadı
                </td>
            </tr>
        `;
        return;
    }
    
    gosterilecekUrunler.forEach(urun => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <strong>${urun.ad}</strong>
                ${urun.aciklama ? `<br><small class="text-muted">${urun.aciklama}</small>` : ''}
            </td>
            <td>
                <span class="kategori-etiket">${urun.kategori}</span>
            </td>
            <td>
                <span class="fiyat">${urun.fiyat.toFixed(2)} ₺</span>
            </td>
            <td>
                <small class="text-muted">${urun.aciklama || '-'}</small>
            </td>
            <td>
                <button class="btn btn-sm btn-warning islem-btn" onclick="urunDuzenle(${urun.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger islem-btn" onclick="urunSil(${urun.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        urunlerTablosu.appendChild(row);
    });
}

// Kategori select'lerini güncelle
function kategoriSelectleriniGuncelle() {
    const urunKategori = document.getElementById('urunKategori');
    const filtreKategori = document.getElementById('filtreKategori');
    const duzenleUrunKategori = document.getElementById('duzenleUrunKategori');
    
    const kategoriOptions = kategoriler.map(k => `<option value="${k.ad}">${k.ad}</option>`).join('');
    
    urunKategori.innerHTML = '<option value="">Kategori Seçin</option>' + kategoriOptions;
    filtreKategori.innerHTML = '<option value="">Tüm Kategoriler</option>' + kategoriOptions;
    duzenleUrunKategori.innerHTML = kategoriOptions;
}

// Kategori ekle
function kategoriEkle() {
    const kategoriAd = document.getElementById('kategoriAd').value.trim();
    
    if (!kategoriAd) {
        alert('Lütfen kategori adını girin!');
        return;
    }
    
    if (kategoriler.some(k => k.ad.toLowerCase() === kategoriAd.toLowerCase())) {
        alert('Bu kategori zaten mevcut!');
        return;
    }
    
    const yeniKategori = {
        id: Date.now(),
        ad: kategoriAd
    };
    
    kategoriler.push(yeniKategori);
    localStorage.setItem('kategoriler', JSON.stringify(kategoriler));
    
    // Arayüzü güncelle
    kategorileriGoster();
    kategoriSelectleriniGuncelle();
    
    // Formu temizle
    document.getElementById('kategoriAd').value = '';
    
    // Başarı mesajı
    showNotification('Kategori başarıyla eklendi!', 'success');
}

// Kategori sil
function kategoriSil(kategoriId) {
    const kategori = kategoriler.find(k => k.id === kategoriId);
    if (!kategori) return;
    
    // Bu kategoriye ait ürün var mı kontrol et
    const kategoriUrunleri = urunler.filter(u => u.kategori === kategori.ad);
    
    if (kategoriUrunleri.length > 0) {
        // Onay modal'ını göster
        silinecekKategoriId = kategoriId;
        document.getElementById('silinecekKategoriAd').textContent = kategori.ad;
        const modal = new bootstrap.Modal(document.getElementById('kategoriSilModal'));
        modal.show();
    } else {
        kategoriSilOnayla();
    }
}

// Kategori silme onayı
function kategoriSilOnayla() {
    if (!silinecekKategoriId) return;
    
    const kategori = kategoriler.find(k => k.id === silinecekKategoriId);
    
    // Kategoriyi sil
    kategoriler = kategoriler.filter(k => k.id !== silinecekKategoriId);
    localStorage.setItem('kategoriler', JSON.stringify(kategoriler));
    
    // Bu kategoriye ait ürünleri de sil
    urunler = urunler.filter(u => u.kategori !== kategori.ad);
    localStorage.setItem('urunler', JSON.stringify(urunler));
    
    // Arayüzü güncelle
    kategorileriGoster();
    urunleriGoster();
    kategoriSelectleriniGuncelle();
    
    // Modal'ı kapat
    const modal = bootstrap.Modal.getInstance(document.getElementById('kategoriSilModal'));
    modal.hide();
    
    silinecekKategoriId = null;
    
    showNotification('Kategori ve ürünleri başarıyla silindi!', 'success');
}

// Ürün ekle
function urunEkle() {
    const urunAd = document.getElementById('urunAd').value.trim();
    const urunKategori = document.getElementById('urunKategori').value;
    const urunFiyat = parseFloat(document.getElementById('urunFiyat').value);
    const urunAciklama = document.getElementById('urunAciklama').value.trim();
    
    if (!urunAd) {
        alert('Lütfen ürün adını girin!');
        return;
    }
    
    if (!urunKategori) {
        alert('Lütfen kategori seçin!');
        return;
    }
    
    if (!urunFiyat || urunFiyat <= 0) {
        alert('Lütfen geçerli bir fiyat girin!');
        return;
    }
    
    const yeniUrun = {
        id: Date.now(),
        ad: urunAd,
        kategori: urunKategori,
        fiyat: urunFiyat,
        aciklama: urunAciklama
    };
    
    urunler.push(yeniUrun);
    localStorage.setItem('urunler', JSON.stringify(urunler));
    
    // Arayüzü güncelle
    urunleriGoster();
    kategorileriGoster();
    
    // Formu temizle
    document.getElementById('urunAd').value = '';
    document.getElementById('urunKategori').value = '';
    document.getElementById('urunFiyat').value = '';
    document.getElementById('urunAciklama').value = '';
    
    showNotification('Ürün başarıyla eklendi!', 'success');
}

// Ürün düzenle
function urunDuzenle(urunId) {
    const urun = urunler.find(u => u.id === urunId);
    if (!urun) return;
    
    // Modal'ı doldur
    document.getElementById('duzenleUrunId').value = urun.id;
    document.getElementById('duzenleUrunAd').value = urun.ad;
    document.getElementById('duzenleUrunKategori').value = urun.kategori;
    document.getElementById('duzenleUrunFiyat').value = urun.fiyat;
    document.getElementById('duzenleUrunAciklama').value = urun.aciklama || '';
    
    // Modal'ı göster
    const modal = new bootstrap.Modal(document.getElementById('urunDuzenleModal'));
    modal.show();
}

// Ürün güncelle
function urunGuncelle() {
    const urunId = parseInt(document.getElementById('duzenleUrunId').value);
    const urunAd = document.getElementById('duzenleUrunAd').value.trim();
    const urunKategori = document.getElementById('duzenleUrunKategori').value;
    const urunFiyat = parseFloat(document.getElementById('duzenleUrunFiyat').value);
    const urunAciklama = document.getElementById('duzenleUrunAciklama').value.trim();
    
    if (!urunAd || !urunKategori || !urunFiyat || urunFiyat <= 0) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }
    
    const urunIndex = urunler.findIndex(u => u.id === urunId);
    if (urunIndex === -1) return;
    
    urunler[urunIndex] = {
        ...urunler[urunIndex],
        ad: urunAd,
        kategori: urunKategori,
        fiyat: urunFiyat,
        aciklama: urunAciklama
    };
    
    localStorage.setItem('urunler', JSON.stringify(urunler));
    
    // Arayüzü güncelle
    urunleriGoster();
    kategorileriGoster();
    
    // Modal'ı kapat
    const modal = bootstrap.Modal.getInstance(document.getElementById('urunDuzenleModal'));
    modal.hide();
    
    showNotification('Ürün başarıyla güncellendi!', 'success');
}

// Ürün sil
function urunSil(urunId) {
    if (!confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
        return;
    }
    
    urunler = urunler.filter(u => u.id !== urunId);
    localStorage.setItem('urunler', JSON.stringify(urunler));
    
    // Arayüzü güncelle
    urunleriGoster();
    kategorileriGoster();
    
    showNotification('Ürün başarıyla silindi!', 'success');
}

// Ürünleri filtrele
function urunleriFiltrele() {
    const kategoriFiltresi = document.getElementById('filtreKategori').value;
    const aramaFiltresi = document.getElementById('filtreArama').value.toLowerCase();
    
    let filtreliUrunler = urunler;
    
    // Kategori filtresi
    if (kategoriFiltresi) {
        filtreliUrunler = filtreliUrunler.filter(u => u.kategori === kategoriFiltresi);
    }
    
    // Arama filtresi
    if (aramaFiltresi) {
        filtreliUrunler = filtreliUrunler.filter(u => 
            u.ad.toLowerCase().includes(aramaFiltresi) ||
            u.aciklama.toLowerCase().includes(aramaFiltresi)
        );
    }
    
    urunleriGoster(filtreliUrunler);
}

// Filtreleri temizle
function filtreleriTemizle() {
    document.getElementById('filtreKategori').value = '';
    document.getElementById('filtreArama').value = '';
    urunleriGoster();
}

// Bildirim göster
function showNotification(message, type = 'info') {
    // Basit alert yerine daha güzel bir bildirim sistemi
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // 3 saniye sonra otomatik kaldır
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

// Ana sayfaya veri aktarımı için fonksiyon
function verileriAnaSayfayaAktar() {
    // Bu fonksiyon ana sayfada çağrılacak
    return {
        kategoriler: kategoriler,
        urunler: urunler
    };
} 