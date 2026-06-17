
import React from 'react'
import { Card, Button } from 'react-bootstrap'

export default function ProyectosComponent() {

    const proyectos = [
        {
            nombre: 'Proyecto 1',
            descripcion: 'Descripcion del proyecto 1'
        },
        {
            nombre: 'Proyecto 2',
            descripcion: 'Descripcion del proyecto 2'
        }
    ]
    return (
        <div>
            <h1>Proyectos</h1>
            <p>Aqui podras encontrar todos los proyectos que hemos desarrollado, cada proyecto tiene una descripcion y un boton para ver mas detalles del proyecto.</p>
            {proyectos.map((proyecto) => (
                <Card style={{ width: '18rem' }} className="mb-3 mt-3 mx-auto d-block shadow">
                    <Card.Img variant="top" src="https://via.placeholder.com/150" />

                    <Card.Body>
                        <Card.Title>{proyecto.nombre}</Card.Title>
                        <Card.Text>
                            {proyecto.descripcion}
                        </Card.Text>
                        <Button variant="primary">Ver Proyecto</Button>
                    </Card.Body>
                </Card>
            ), [])}
        </div>
    )
}