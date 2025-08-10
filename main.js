const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets/icon.ico'),
    title: 'Restoran Adisyon Programı'
  });

  mainWindow.loadFile('index.html');
  
  // Geliştirme sırasında DevTools'u açmak için:
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Adisyon kaydetme
ipcMain.handle('save-adisyon', async (event, adisyonData) => {
  try {
    const fileName = `adisyon_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`;
    const filePath = path.join(__dirname, 'adisyonlar', fileName);
    
    // Adisyonlar klasörünü oluştur
    if (!fs.existsSync(path.join(__dirname, 'adisyonlar'))) {
      fs.mkdirSync(path.join(__dirname, 'adisyonlar'));
    }
    
    fs.writeFileSync(filePath, JSON.stringify(adisyonData, null, 2));
    return { success: true, filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Adisyon yazdırma
ipcMain.handle('print-adisyon', async (event, adisyonData) => {
  try {
    const { dialog } = require('electron');
    const result = await dialog.showSaveDialog(mainWindow, {
      title: 'Adisyonu Kaydet',
      defaultPath: `adisyon_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.txt`,
      filters: [
        { name: 'Metin Dosyası', extensions: ['txt'] },
        { name: 'Tüm Dosyalar', extensions: ['*'] }
      ]
    });

    if (!result.canceled) {
      const content = generateAdisyonText(adisyonData);
      fs.writeFileSync(result.filePath, content, 'utf8');
      return { success: true, filePath: result.filePath };
    }
    return { success: false, canceled: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Ödeme kaydetme
ipcMain.handle('save-odeme', async (event, odemeData) => {
  try {
    const fileName = `odeme_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`;
    const filePath = path.join(__dirname, 'odemeler', fileName);
    
    // Ödemeler klasörünü oluştur
    if (!fs.existsSync(path.join(__dirname, 'odemeler'))) {
      fs.mkdirSync(path.join(__dirname, 'odemeler'));
    }
    
    fs.writeFileSync(filePath, JSON.stringify(odemeData, null, 2));
    return { success: true, filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

function generateAdisyonText(adisyonData) {
  let content = '='.repeat(40) + '\n';
  content += '        RESTORAN ADİSYONU\n';
  content += '='.repeat(40) + '\n\n';
  content += `Tarih: ${adisyonData.tarih}\n`;
  content += `Masa No: ${adisyonData.masaNo}\n`;
          content += `Sistem: ${adisyonData.garson}\n\n`;
  content += '-'.repeat(40) + '\n';
  content += 'ÜRÜN ADI'.padEnd(25) + 'ADET'.padStart(5) + 'FİYAT'.padStart(10) + '\n';
  content += '-'.repeat(40) + '\n';
  
  adisyonData.urunler.forEach(urun => {
    content += urun.ad.padEnd(25) + 
               urun.adet.toString().padStart(5) + 
               urun.fiyat.toFixed(2).padStart(10) + '\n';
  });
  
  content += '-'.repeat(40) + '\n';
  content += 'GENEL TOPLAM:'.padEnd(30) + adisyonData.genelToplam.toFixed(2).padStart(10) + '\n';
  content += '='.repeat(40) + '\n';
  content += '        İyi Günler Dileriz!\n';
  content += '='.repeat(40) + '\n';
  
  return content;
} 