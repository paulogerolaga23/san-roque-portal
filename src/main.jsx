import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./global.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { BrowserRouter } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <ToastContainer  position='top-right' autoClose={3000} closeOnClick pauseOnHover={false}/>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
