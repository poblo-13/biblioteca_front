
import { useState } from 'react'

const baseUrl = document.getElementById('root')?.dataset.baseUrl || '/'
// Portadas alternativas para libros que no muestran imagen por ISBN
const portadasAlternativas = {
    '9788466344579':
        `${baseUrl}portadas/el-nombre-del-viento.jpg`,

    '9789684328037':
        'https://covers.openlibrary.org/b/id/13769351-M.jpg?default=false',

    '9788466361903':
        'https://covers.openlibrary.org/b/id/8634250-M.jpg?default=false',

    '9786075647289':
        'https://covers.openlibrary.org/b/id/12330705-M.jpg?default=false',
}

function PortadaLibro({ isbn, titulo }) {
    const [sinPortada, setSinPortada] = useState(false)

    const urlPortada =
        portadasAlternativas[isbn] ??
        `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`

    return (
        <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-crema sm:h-60">
            {sinPortada ? (
                <div
                    role="img"
                    aria-label={`Portada no disponible para ${titulo}`}
                    className="flex h-full w-full flex-col items-center justify-center gap-4 bg-oliva/10 px-6 text-center"
                >
                    <span aria-hidden="true" className="text-5xl">
                        📖
                    </span>

                    <span className="font-heading text-lg font-bold text-bosque">
                        {titulo}
                    </span>

                    <span className="text-xs text-bosque/60">
                        Lecturas para Todos
                    </span>
                </div>
            ) : (
                <img
                    src={urlPortada}
                    alt={`Portada de ${titulo}`}
                    loading="lazy"
                    onError={() => setSinPortada(true)}
                    className="h-full w-full object-contain"
                />
            )}
        </div>
    )
}

export default PortadaLibro
