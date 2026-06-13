import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'
import { store } from './store/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster 
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#12121c',
              color: '#e7e5f0',
              border: '1px solid #2a2a3d',
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
