
import React from 'react'
import { Card, Button } from 'react-bootstrap'

export default function HomePage() {



  return (
    <>
      <h1 className="display-4">Home Page</h1>

      {/* generamos cardas con los proyectos, cada card tiene un boton para ir a la pagina del proyecto, el boton se llama "Ver Proyecto" en bootstrap se llama "btn btn-primary"
       */}

      {/* hacemos una descripcion bienvenidos FPR Desarrollo, aqui podras encontrar todos los proyectos que hemos desarrollado, cada proyecto tiene una descripcion y un boton para ver mas detalles del proyecto. */}
      <p className="lead">Bienvenidos a FPR Desarrollo, aqui podras encontrar todos los proyectos que hemos desarrollado, cada proyecto tiene una descripcion y un boton para ver mas detalles del proyecto.</p>

      {/* ofrecemos desarrollar tu web o software con los precios mas comeptitivos del mercado */}
      <p className="lead">Ofrecemos desarrollar tu web o software con los precios mas comeptitivos del mercado.</p>


      {/* cotiza tu proyecto ahora */}
      <Button variant="primary" className="mb-3">Cotiza tu proyecto ahora</Button>



    </>
  )
}
