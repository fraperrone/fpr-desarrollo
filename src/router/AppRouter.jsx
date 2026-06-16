import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import HomePage from '../pages/HomePage'




export default function AppRouter() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<HomePage />} />          
          <Route path='*' element={<HomePage />} />
        </Route>
      </Routes>
    </div>
  )
}
