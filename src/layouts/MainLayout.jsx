// diseniamos el mainlayout para que sea el contenedor de toda la app, es decir, el header, el footer y el main donde se renderizan las rutas
import { Outlet } from 'react-router-dom'
import MyFooter from '../components/Footer'
import MyNavbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <>
      <MyNavbar />
      <main className="container pt-5">
        <Outlet />
      </main>
      <MyFooter />
    </>
  )
}

