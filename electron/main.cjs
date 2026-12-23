const { app, BrowserWindow, Menu } = require('electron')
const path = require('node:path')

let win

function createWindow() {
  win = new BrowserWindow({
    width: 500,
    height: 540,
    minWidth: 420,
    minHeight: 500,
    useContentSize: true,
    // Hide the Windows title bar and draw its three buttons over the app's blue bar.
    titleBarStyle: 'hidden',
    titleBarOverlay: { color: '#435ba0', symbolColor: '#ffffff', height: 48 },
    title: 'Daydream',
    backgroundColor: '#dae5ff',
  })
  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
}

// One window only, so two copies can't overwrite each other's notes.
if (!app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => {
    if (win.isMinimized()) win.restore()
    win.focus()
  })
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null)
    createWindow()
  })
  app.on('window-all-closed', () => app.quit())
}
