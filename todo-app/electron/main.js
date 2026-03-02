import { app, BrowserWindow } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let mainWindow

app.on('ready', () =>
{
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  })

  if (app.isPackaged)
  {
    // Build / Installer
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  } else
  {
    // Dev
    mainWindow.loadURL('http://localhost:5173')
  }

  mainWindow.on('closed', () =>
  {
    mainWindow = null
  })
})

app.on('window-all-closed', () =>
{
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () =>
{
  if (BrowserWindow.getAllWindows().length === 0)
  {
    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      },
    })
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
})
