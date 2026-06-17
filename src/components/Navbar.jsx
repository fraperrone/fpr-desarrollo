import { Navbar, Nav, Container, Button } from 'react-bootstrap'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom' // importamos useNavigate para navegación programática

// importamos el logo
import logo from '../assets/fprlogo.png'
export default function MyNavbar() {

  // Funciones que cambian el estado
  const handleOpen = () => setShowModal(true) // abre el modal
  const handleClose = () => setShowModal(false) // cierra el modal

  ////////////////////////////////////////////////////////////////
  // uilizamos useNavigate
  const navigate = useNavigate()

  // hacemos navigate generico
  const handleNavigate = (path) => {
    navigate(path) // navega a la ruta especificada
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand onClick={() => handleNavigate('/')}>
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top"
          />{' '}
          FPR Desarrollo Web & Software
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link onClick={() => handleNavigate('/')}>Inicio</Nav.Link>
            <Nav.Link onClick={() => handleNavigate('/proyectos')}>Proyectos</Nav.Link>
            <Nav.Link onClick={() => handleNavigate('/contacto')}>Contacto</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
