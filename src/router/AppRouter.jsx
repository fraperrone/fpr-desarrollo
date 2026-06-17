import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import HomePage from '../pages/HomePage'
import ProyectosPage from '../pages/ProyectosPage'
import ContactoPage from '../pages/ContactoPage'




export default function AppRouter() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path='/proyectos' element={<ProyectosPage />} />
          <Route path='/contacto' element={<ContactoPage />} />          
          <Route path='*' element={<HomePage />} />
        </Route>
      </Routes>
    </div>
  )
}
