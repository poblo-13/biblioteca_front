
import { useState } from 'react'

function PortadaLibro({ isbn, titulo }) {
    const [sinPortada, setSinPortada] = useState(false)

    const urlPortada =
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
