import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './store/store.ts'
import { BrowserRouter } from 'react-router-dom'
import ContextProvider from './components/ContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     
    <Provider store={store}>
        <ContextProvider>
   <BrowserRouter>
    <App />
     </BrowserRouter>
     </ContextProvider>
    </Provider>
   
  </StrictMode>,
)
