
import { http, HttpResponse } from 'msw/http'
import { graphql } from 'msw/graphql'

import { libros } from './libros'
import { usuarios } from './usuarios'
import { prestamos } from './prestamos'
import { calcularDisponibilidad } from '../utils/disponibilidad'

const apiGraphQL = graphql.link('*/graphql')

export const handlers = [
    // REST: consultar libros, disponibilidad y usuarios con préstamos activos
    http.get('*/api/libros', () => {
        const catalogo = libros.map((libro) => {
            const prestamosActivos = prestamos.filter(
                (prestamo) =>
                    prestamo.libroId === libro.id &&
                    prestamo.estado === 'activo'
            )

            const usuariosConPrestamo = prestamosActivos
                .map((prestamo) =>
                    usuarios.find(
                        (usuario) => usuario.id === prestamo.usuarioId
                    )
                )
                .filter(Boolean)
                .map((usuario) => ({
                    id: usuario.id,
                    nombre: usuario.nombre,
                }))

            return {
                ...libro,
                ...calcularDisponibilidad(libro, prestamos),
                usuariosConPrestamo,
            }
        })

        return HttpResponse.json(catalogo)
    }),

    // GraphQL: consultar usuarios y sus préstamos
    apiGraphQL.query('ObtenerUsuarios', () => {
        const usuariosConPrestamos = usuarios.map((usuario) => ({
            ...usuario,

            prestamos: prestamos
                .filter((prestamo) => prestamo.usuarioId === usuario.id)
                .map((prestamo) => ({
                    ...prestamo,

                    libro:
                        libros.find(
                            (libro) => libro.id === prestamo.libroId
                        ) ?? null,
                })),
        }))

        return HttpResponse.json({
            data: {
                usuarios: usuariosConPrestamos,
            },
        })
    }),
]
