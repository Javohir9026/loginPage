import { createRoot } from 'react-dom/client'
import './index.css'
import Form from './components/Form'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <>
    <Form/>
    <ToastContainer/>
  </>
)
