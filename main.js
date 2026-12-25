const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// Smooth video: make sure GPU decoding is used and background throttling doesn't hurt.
app.commandLine.appendSwitch('enable-features', 'VaapiVideoDecoder,PlatformHEVCDecoderSupport');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 900, minHeight: 600,
    title: 'Study OS',
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#0b0e14',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // external links open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  // F11 fullscreen, F12 devtools
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (i.type === 'keyDown' && i.key === 'F12') { win.webContents.toggleDevTools(); e.preventDefault(); }
  });
}
Menu.setApplicationMenu(null);
const lock = app.requestSingleInstanceLock();
if (!lock) app.quit();
else app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());