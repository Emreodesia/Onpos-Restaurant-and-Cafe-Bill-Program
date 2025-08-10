const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    saveAdisyon: (data) => ipcRenderer.invoke('save-adisyon', data),
    printAdisyon: (data) => ipcRenderer.invoke('print-adisyon', data),
    saveOdeme: (data) => ipcRenderer.invoke('save-odeme', data)
}); 