
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    generoSeleccionado: 'Todos',
}

const bibliotecaSlice = createSlice({
    name: 'biblioteca',
    initialState,
    reducers: {
        seleccionarGenero: (state, action) => {
            state.generoSeleccionado = action.payload
        },
    },
})

export const { seleccionarGenero } = bibliotecaSlice.actions

export default bibliotecaSlice.reducer
