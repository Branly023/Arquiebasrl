import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "../styles/globals.css";
import { HeroUIProvider } from '@heroui/react'
import { BrowserRouter } from 'react-router-dom';
import App from './pages/App';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
     <HeroUIProvider>
      <App />
    </HeroUIProvider>
  </BrowserRouter>
)
