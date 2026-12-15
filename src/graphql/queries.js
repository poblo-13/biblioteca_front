
import { gql } from '@apollo/client'

export const OBTENER_USUARIOS = gql`
  query ObtenerUsuarios {
    usuarios {
      id
      nombre
      prestamos {
        id
        estado
        fechaPrestamo
        fechaDevolucionPrevista
        fechaDevolucionReal
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`
