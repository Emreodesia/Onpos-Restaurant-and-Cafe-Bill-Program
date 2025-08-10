// Global değişkenler
let urunler = [];
let secilenUrunler = [];
let secilenUrun = null;
let secilenMasa = null;
let masalar = [];

// Ürün veritabanı
const urunVeritabani = [
    // Yemekler
    { id: 1, ad: "Döner", fiyat: 45.00, kategori: "Yemekler" },
    { id: 2, ad: "İskender", fiyat: 65.00, kategori: "Yemekler" },
    { id: 3, ad: "Lahmacun", fiyat: 25.00, kategori: "Yemekler" },
    { id: 4, ad: "Pide", fiyat: 35.00, kategori: "Yemekler" },
    { id: 5, ad: "Kebap", fiyat: 75.00, kategori: "Yemekler" },
    { id: 6, ad: "Çorba", fiyat: 20.00, kategori: "Yemekler" },
    { id: 7, ad: "Pilav", fiyat: 15.00, kategori: "Yemekler" },
    { id: 8, ad: "Makarna", fiyat: 30.00, kategori: "Yemekler" },
    
    // İçecekler
    { id: 9, ad: "Çay", fiyat: 5.00, kategori: "İçecekler" },
    { id: 10, ad: "Kahve", fiyat: 12.00, kategori: "İçecekler" },
    { id: 11, ad: "Kola", fiyat: 8.00, kategori: "İçecekler" },
    { id: 12, ad: "Su", fiyat: 3.00, kategori: "İçecekler" },
    { id: 13, ad: "Ayran", fiyat: 6.00, kategori: "İçecekler" },
    { id: 14, ad: "Meyve Suyu", fiyat: 10.00, kategori: "İçecekler" },
    { id: 15, ad: "Limonata", fiyat: 12.00, kategori: "İçecekler" },
    
    // Tatlılar
    { id: 16, ad: "Baklava", fiyat: 25.00, kategori: "Tatlılar" },
    { id: 17, ad: "Künefe", fiyat: 30.00, kategori: "Tatlılar" },
    { id: 18, ad: "Sütlaç", fiyat: 15.00, kategori: "Tatlılar" },
    { id: 19, ad: "Kemalpaşa", fiyat: 12.00, kategori: "Tatlılar" },
    { id: 20, ad: "Dondurma", fiyat: 18.00, kategori: "Tatlılar" },
    
    // Salatalar
    { id: 21, ad: "Çoban Salata", fiyat: 20.00, kategori: "Salatalar" },
    { id: 22, ad: "Sezar Salata", fiyat: 25.00, kategori: "Salatalar" },
    { id: 23, ad: "Gavurdağı Salata", fiyat: 18.00, kategori: "Salatalar" },
    { id: 24, ad: "Mevsim Salata", fiyat: 15.00, kategori: "Salatalar" }
];

// Sayfa yüklendiğinde çalışacak fonksiyonlar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sayfa yüklendi, sistem başlatılıyor...');
    
    urunler = [...urunVeritabani];
    console.log('Ürünler yüklendi:', urunler.length);
    
    masalariOlustur();
    console.log('Masalar oluşturuldu:', masalar.length);
    
    urunleriGoster();
    saatGuncelle();
    setInterval(saatGuncelle, 1000);
    
    console.log('Sistem başlatıldı!');
});

// Masaları oluştur
function masalariOlustur() {
    masalar = [];
    for (let i = 1; i <= 30; i++) {
        masalar.push({
            id: i,
            numara: i,
            durum: 'bos', // bos, dolu, secili
            toplam: 0
        });
    }
    masalariGoster();
}

// Masaları göster
function masalariGoster() {
    const masaGrid = document.getElementById('masaGrid');
    if (!masaGrid) {
        console.error('Masa grid bulunamadı!');
        return;
    }
    
    masaGrid.innerHTML = '';
    
    masalar.forEach(masa => {
        const masaBtn = document.createElement('button');
        
        // CSS sınıfını belirle
        let cssClass = 'masa-btn';
        if (masa.durum === 'secili') {
            cssClass += ' secili';
        } else if (masa.durum === 'dolu') {
            cssClass += ' dolu';
        }
        
        masaBtn.className = cssClass;
        masaBtn.type = 'button'; // Form submit'i engellemek için
        
        // Masa doluysa fiyat bilgisini göster
        if (masa.durum === 'dolu') {
            masaBtn.innerHTML = `
                <div>${masa.numara}</div>
                <small>${masa.toplam.toFixed(2)} ₺</small>
            `;
        } else {
            masaBtn.textContent = masa.numara;
        }
        
        // Tıklama olayını ekle
        masaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Masa butonu tıklandı:', masa.id, 'Durum:', masa.durum);
            masaSec(masa.id);
        });
        
        masaGrid.appendChild(masaBtn);
    });
    
    console.log('Masalar gösterildi, toplam:', masalar.length);
    console.log('Seçili masa:', secilenMasa);
}

// Masa seç
function masaSec(masaId) {
    console.log('Masa seçildi:', masaId); // Debug için
    
    const masa = masalar.find(m => m.id === masaId);
    if (!masa) {
        console.error('Masa bulunamadı:', masaId);
        return;
    }
    
    // Eğer masa doluysa, ödeme seçeneklerini göster
    if (masa.durum === 'dolu') {
        odemeSecenekleriGoster(masa);
        return;
    }
    
    // Eğer masa seçiliyse ve ürünler varsa, mevcut adisyonu yükle
    if (masa.durum === 'secili' && secilenUrunler.length > 0) {
        // Zaten seçili, bir şey yapma
        return;
    }
    
    // Eğer başka bir masa seçiliyse ve ürünler varsa, uyarı ver
    if (secilenMasa && secilenMasa !== masaId && secilenUrunler.length > 0) {
        const secim = confirm(`Masa ${secilenMasa}'de ürünler var. Yeni masa seçmek istediğinizden emin misiniz?\n\nOK: Yeni masa seç\nCancel: Mevcut masada kal`);
        
        if (!secim) {
            return;
        }
    }
    
    // Önceki seçimi temizle
    if (secilenMasa) {
        const oncekiMasa = masalar.find(m => m.id === secilenMasa);
        if (oncekiMasa && oncekiMasa.durum !== 'dolu') {
            oncekiMasa.durum = 'bos';
        }
    }
    
    // Yeni seçimi yap
    secilenMasa = masaId;
    masa.durum = 'secili';
    
    console.log('Seçilen masa:', secilenMasa); // Debug için
    
    // Seçili masa bilgisini güncelle
    const seciliMasaGoster = document.getElementById('seciliMasaGoster');
    if (seciliMasaGoster) {
        seciliMasaGoster.textContent = secilenMasa ? `Masa ${secilenMasa}` : 'Henüz seçilmedi';
    }
    
    masalariGoster();
}

// Ödeme seçeneklerini göster
function odemeSecenekleriGoster(masa) {
    // Modal içeriğini doldur
    document.getElementById('modalMasaNo').textContent = masa.numara;
    document.getElementById('modalToplamTutar').textContent = `${masa.toplam.toFixed(2)} ₺`;
    document.getElementById('modalTarih').textContent = masa.adisyonData ? masa.adisyonData.tarih : new Date().toLocaleString('tr-TR');
    
    // Ürün listesini doldur
    const urunlerListesi = document.getElementById('modalUrunlerListesi');
    urunlerListesi.innerHTML = '';
    
    if (masa.adisyonData && masa.adisyonData.urunler) {
        masa.adisyonData.urunler.forEach(urun => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${urun.ad}</td>
                <td>${urun.adet}</td>
                <td>${urun.toplamFiyat.toFixed(2)} ₺</td>
            `;
            urunlerListesi.appendChild(row);
        });
    }
    
    // Modal'ı göster
    const modal = new bootstrap.Modal(document.getElementById('odemeModal'));
    modal.show();
    
    // Modal'a masa bilgisini sakla
    document.getElementById('odemeModal').setAttribute('data-masa-id', masa.id);
}

// Modal'dan ödemeyi kasaya aktar
function odemeyiKasayaAktarModal() {
    const masaId = parseInt(document.getElementById('odemeModal').getAttribute('data-masa-id'));
    const masa = masalar.find(m => m.id === masaId);
    
    if (masa) {
        odemeyiKasayaAktar(masa);
        
        // Modal'ı kapat
        const modal = bootstrap.Modal.getInstance(document.getElementById('odemeModal'));
        modal.hide();
    }
}

// Ödemeyi kasaya aktar
async function odemeyiKasayaAktar(masa) {
    try {
        // Kasa dosyasına ödeme bilgisini kaydet
        const odemeData = {
            masaNo: masa.numara,
            toplam: masa.toplam,
            tarih: new Date().toLocaleString('tr-TR'),
            durum: 'odendi',
            adisyonData: masa.adisyonData
        };
        
        // Electron API kontrolü
        if (typeof window.electronAPI !== 'undefined' && window.electronAPI.saveOdeme) {
            const result = await window.electronAPI.saveOdeme(odemeData);
            
            if (result.success) {
                // Masayı boşalt
                masa.durum = 'bos';
                masa.toplam = 0;
                masa.adisyonData = null;
                
                // Masa görünümünü güncelle
                masalariGoster();
                
                alert(`Masa ${masa.numara} ödemesi başarıyla kasaya aktarıldı!\nToplam: ${masa.toplam.toFixed(2)} ₺`);
            } else {
                alert('Ödeme aktarılırken hata oluştu: ' + result.error);
            }
        } else {
            // Electron API yoksa simüle et
            console.log('Electron API bulunamadı, ödeme simüle ediliyor...');
            
            // Masayı boşalt
            masa.durum = 'bos';
            masa.toplam = 0;
            masa.adisyonData = null;
            
            // Masa görünümünü güncelle
            masalariGoster();
            
            alert(`Masa ${masa.numara} ödemesi başarıyla kasaya aktarıldı!\nToplam: ${masa.toplam.toFixed(2)} ₺`);
        }
    } catch (error) {
        console.error('Ödeme aktarma hatası:', error);
        alert('Bir hata oluştu: ' + error.message);
    }
}

// Saat güncelleme
function saatGuncelle() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('tr-TR');
    document.getElementById('current-time').textContent = timeString;
}

// Ürünleri gösterme
function urunleriGoster() {
    const urunlerDiv = document.getElementById('urunler');
    urunlerDiv.innerHTML = '';
    
    urunler.forEach(urun => {
        const urunBtn = document.createElement('div');
        urunBtn.className = 'col-md-3 col-sm-4 col-6 mb-2';
        urunBtn.innerHTML = `
            <button class="btn btn-outline-primary urun-btn w-100" 
                    onclick="urunSec(${urun.id})">
                <div class="urun-ad">${urun.ad}</div>
                <div class="urun-fiyat">${urun.fiyat.toFixed(2)} ₺</div>
                <div class="urun-kategori">${urun.kategori}</div>
            </button>
        `;
        urunlerDiv.appendChild(urunBtn);
    });
}

// Ürün seçme
function urunSec(urunId) {
    secilenUrun = urunler.find(u => u.id === urunId);
    if (secilenUrun) {
        document.getElementById('modalUrunAd').value = secilenUrun.ad;
        document.getElementById('modalUrunFiyat').value = secilenUrun.fiyat.toFixed(2) + ' ₺';
        document.getElementById('modalUrunAdet').value = 1;
        
        const modal = new bootstrap.Modal(document.getElementById('urunModal'));
        modal.show();
    }
}

// Ürün ekleme
function urunEkle() {
    if (!secilenUrun) return;
    
    const adet = parseInt(document.getElementById('modalUrunAdet').value);
    if (adet <= 0) {
        alert('Lütfen geçerli bir adet girin!');
        return;
    }
    
    // Aynı ürün zaten varsa adetini artır
    const mevcutUrun = secilenUrunler.find(u => u.id === secilenUrun.id);
    if (mevcutUrun) {
        mevcutUrun.adet += adet;
        mevcutUrun.toplamFiyat = mevcutUrun.adet * mevcutUrun.fiyat;
    } else {
        secilenUrunler.push({
            id: secilenUrun.id,
            ad: secilenUrun.ad,
            fiyat: secilenUrun.fiyat,
            adet: adet,
            toplamFiyat: secilenUrun.fiyat * adet
        });
    }
    
    secilenUrunleriGoster();
    toplamHesapla();
    
    // Modal'ı kapat
    const modal = bootstrap.Modal.getInstance(document.getElementById('urunModal'));
    modal.hide();
}

// Seçilen ürünleri gösterme
function secilenUrunleriGoster() {
    const tbody = document.getElementById('secilenUrunler');
    tbody.innerHTML = '';
    
    secilenUrunler.forEach((urun, index) => {
        const row = document.createElement('tr');
        row.className = 'fade-in';
        row.innerHTML = `
            <td>${urun.ad}</td>
            <td>
                <div class="btn-group btn-group-sm" role="group">
                    <button class="btn btn-outline-secondary" onclick="adetDegistir(${index}, -1)">-</button>
                    <span class="btn btn-outline-secondary disabled">${urun.adet}</span>
                    <button class="btn btn-outline-secondary" onclick="adetDegistir(${index}, 1)">+</button>
                </div>
            </td>
            <td>${urun.toplamFiyat.toFixed(2)} ₺</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="urunSil(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Adet değiştirme
function adetDegistir(index, deger) {
    const urun = secilenUrunler[index];
    const yeniAdet = urun.adet + deger;
    
    if (yeniAdet <= 0) {
        urunSil(index);
    } else {
        urun.adet = yeniAdet;
        urun.toplamFiyat = urun.fiyat * yeniAdet;
        secilenUrunleriGoster();
        toplamHesapla();
    }
}

// Ürün silme
function urunSil(index) {
    secilenUrunler.splice(index, 1);
    secilenUrunleriGoster();
    toplamHesapla();
}

// Toplam hesaplama
function toplamHesapla() {
    const genelToplam = secilenUrunler.reduce((toplam, urun) => toplam + urun.toplamFiyat, 0);
    document.getElementById('genelToplam').textContent = genelToplam.toFixed(2) + ' ₺';
}

// Ürün filtreleme
function filterUrunler() {
    const kategori = document.getElementById('kategori').value;
    const searchTerm = document.getElementById('searchUrun').value.toLowerCase();
    
    urunler = urunVeritabani.filter(urun => {
        const kategoriMatch = !kategori || urun.kategori === kategori;
        const searchMatch = !searchTerm || urun.ad.toLowerCase().includes(searchTerm);
        return kategoriMatch && searchMatch;
    });
    
    urunleriGoster();
}

// Adisyon kaydetme
async function adisyonKaydet() {
    if (secilenUrunler.length === 0) {
        alert('Lütfen önce ürün ekleyin!');
        return;
    }
    
    if (!secilenMasa) {
        alert('Lütfen bir masa seçin!');
        return;
    }
    
    const genelToplam = parseFloat(document.getElementById('genelToplam').textContent.replace(' ₺', ''));
    
    const masa = masalar.find(m => m.id === secilenMasa);
    const isGuncelleme = masa.durum === 'dolu' && masa.adisyonData;
    
    const adisyonData = {
        tarih: isGuncelleme ? masa.adisyonData.tarih : new Date().toLocaleString('tr-TR'),
        guncellemeTarihi: new Date().toLocaleString('tr-TR'),
        masaNo: secilenMasa,
        garson: 'Sistem',
        urunler: secilenUrunler,
        genelToplam: genelToplam,
        isGuncelleme: isGuncelleme
    };
    
    try {
        // Electron API kontrolü
        if (typeof window.electronAPI !== 'undefined' && window.electronAPI.saveAdisyon) {
            const result = await window.electronAPI.saveAdisyon(adisyonData);
            if (result.success) {
                // Masayı dolu olarak işaretle
                const masa = masalar.find(m => m.id === secilenMasa);
                masa.durum = 'dolu';
                masa.toplam = genelToplam;
                masa.adisyonData = adisyonData;
                
                // Masa görünümünü güncelle
                masalariGoster();
                
                // Adisyonu temizle
                const kaydedilenMasa = secilenMasa;
                secilenUrunler = [];
                secilenMasa = null;
                secilenUrunleriGoster();
                toplamHesapla();
                
                const mesaj = isGuncelleme ? 
                    `Masa ${kaydedilenMasa} adisyonu başarıyla güncellendi!\nToplam: ${genelToplam.toFixed(2)} ₺` :
                    `Masa ${kaydedilenMasa} için adisyon başarıyla kaydedildi!\nToplam: ${genelToplam.toFixed(2)} ₺`;
                alert(mesaj);
            } else {
                alert('Adisyon kaydedilirken hata oluştu: ' + result.error);
            }
        } else {
            // Electron API yoksa simüle et
            console.log('Electron API bulunamadı, simüle ediliyor...');
            
            // Masayı dolu olarak işaretle
            const masa = masalar.find(m => m.id === secilenMasa);
            masa.durum = 'dolu';
            masa.toplam = genelToplam;
            masa.adisyonData = adisyonData;
            
            // Masa görünümünü güncelle
            masalariGoster();
            
            // Adisyonu temizle
            const kaydedilenMasa = secilenMasa;
            secilenUrunler = [];
            secilenMasa = null;
            secilenUrunleriGoster();
            toplamHesapla();
            
            const mesaj = isGuncelleme ? 
                `Masa ${kaydedilenMasa} adisyonu başarıyla güncellendi!\nToplam: ${genelToplam.toFixed(2)} ₺` :
                `Masa ${kaydedilenMasa} için adisyon başarıyla kaydedildi!\nToplam: ${genelToplam.toFixed(2)} ₺`;
            alert(mesaj);
        }
    } catch (error) {
        console.error('Adisyon kaydetme hatası:', error);
        alert('Bir hata oluştu: ' + error.message);
    }
}

// Adisyon yazdırma
async function adisyonYazdir() {
    if (secilenUrunler.length === 0) {
        alert('Lütfen önce ürün ekleyin!');
        return;
    }
    
    if (!secilenMasa) {
        alert('Lütfen bir masa seçin!');
        return;
    }
    
    const adisyonData = {
        tarih: new Date().toLocaleString('tr-TR'),
        masaNo: secilenMasa,
        garson: 'Sistem',
        urunler: secilenUrunler,
        genelToplam: parseFloat(document.getElementById('genelToplam').textContent.replace(' ₺', ''))
    };
    
    try {
        // Electron API kontrolü
        if (typeof window.electronAPI !== 'undefined' && window.electronAPI.printAdisyon) {
            const result = await window.electronAPI.printAdisyon(adisyonData);
            if (result.success) {
                alert('Adisyon başarıyla yazdırıldı!');
            } else if (result.canceled) {
                // Kullanıcı iptal etti
            } else {
                alert('Adisyon yazdırılırken hata oluştu: ' + result.error);
            }
        } else {
            // Electron API yoksa simüle et
            console.log('Electron API bulunamadı, yazdırma simüle ediliyor...');
            alert('Adisyon yazdırma simüle edildi!');
        }
    } catch (error) {
        console.error('Adisyon yazdırma hatası:', error);
        alert('Bir hata oluştu: ' + error.message);
    }
}

// Adisyon temizleme
function adisyonTemizle() {
    if (secilenUrunler.length === 0) {
        alert('Temizlenecek adisyon bulunamadı!');
        return;
    }
    
    if (confirm('Adisyonu temizlemek istediğinizden emin misiniz?')) {
        // Önceki seçili masayı temizle
        if (secilenMasa) {
            const oncekiMasa = masalar.find(m => m.id === secilenMasa);
            if (oncekiMasa && oncekiMasa.durum === 'secili') {
                oncekiMasa.durum = 'bos';
            }
        }
        
        secilenUrunler = [];
        secilenMasa = null;
        secilenUrunleriGoster();
        
        // Seçili masa bilgisini güncelle
        const seciliMasaGoster = document.getElementById('seciliMasaGoster');
        if (seciliMasaGoster) {
            seciliMasaGoster.textContent = 'Henüz seçilmedi';
        }
        
        masalariGoster();
        toplamHesapla();
        alert('Adisyon temizlendi!');
    }
}

// Mevcut adisyona ürün ekleme
function mevcutAdisyonaEkle() {
    // Dolu masaları listele
    doluMasalariListele();
}

// Dolu masaları listele
function doluMasalariListele() {
    const doluMasalar = masalar.filter(masa => masa.durum === 'dolu');
    
    const doluMasalarListesi = document.getElementById('doluMasalarListesi');
    const doluMasalarYok = document.getElementById('doluMasalarYok');
    
    if (doluMasalar.length === 0) {
        doluMasalarListesi.innerHTML = '';
        doluMasalarYok.style.display = 'block';
    } else {
        doluMasalarYok.style.display = 'none';
        doluMasalarListesi.innerHTML = '';
        
        doluMasalar.forEach(masa => {
            const masaCard = document.createElement('div');
            masaCard.className = 'col-md-4 col-sm-6 mb-3';
            masaCard.innerHTML = `
                <div class="card h-100 masa-secim-card" onclick="masaAdisyonaEkleSec(${masa.id})">
                    <div class="card-header bg-danger text-white text-center">
                        <h6 class="mb-0">
                            <i class="fas fa-table me-2"></i>Masa ${masa.numara}
                        </h6>
                    </div>
                    <div class="card-body text-center">
                        <div class="mb-2">
                            <span class="badge bg-success fs-6">${masa.toplam.toFixed(2)} ₺</span>
                        </div>
                        <div class="small text-muted">
                            <i class="fas fa-clock me-1"></i>${masa.adisyonData ? masa.adisyonData.tarih : 'N/A'}
                        </div>
                        <div class="mt-2">
                            <span class="badge bg-info">${masa.adisyonData ? masa.adisyonData.urunler.length : 0} Ürün</span>
                        </div>
                    </div>
                    <div class="card-footer text-center">
                        <button class="btn btn-warning btn-sm w-100">
                            <i class="fas fa-plus-circle me-2"></i>Bu Masaya Ekle
                        </button>
                    </div>
                </div>
            `;
            doluMasalarListesi.appendChild(masaCard);
        });
    }
    
    // Modal'ı göster
    const doluMasalarModal = new bootstrap.Modal(document.getElementById('doluMasalarModal'));
    doluMasalarModal.show();
}

// Dolu masadan adisyona ekleme seçimi
function masaAdisyonaEkleSec(masaId) {
    const masa = masalar.find(m => m.id === masaId);
    if (!masa) {
        alert('Masa bulunamadı!');
        return;
    }
    
    // Modal'ı kapat
    const doluMasalarModal = bootstrap.Modal.getInstance(document.getElementById('doluMasalarModal'));
    doluMasalarModal.hide();
    
    // Masayı seç ve adisyonu yükle
    secilenMasa = masaId;
    masa.durum = 'secili';
    
    // Mevcut ürünleri yükle
    secilenUrunler = [...masa.adisyonData.urunler];
    secilenUrunleriGoster();
    toplamHesapla();
    
    // Seçili masa bilgisini güncelle
    const seciliMasaGoster = document.getElementById('seciliMasaGoster');
    if (seciliMasaGoster) {
        seciliMasaGoster.textContent = `Masa ${masa.numara} (Mevcut Adisyon)`;
    }
    
    // Masa görünümünü güncelle
    masalariGoster();
    
    // Başarı mesajı
    setTimeout(() => {
        alert(`Masa ${masa.numara} adisyonu yüklendi!\n\nMevcut ürünler: ${masa.adisyonData.urunler.length} adet\nToplam: ${masa.toplam.toFixed(2)} ₺\n\nArtık yeni ürünler ekleyebilirsiniz.`);
    }, 300);
}

// Electron API'leri preload.js dosyasında tanımlanmıştır 