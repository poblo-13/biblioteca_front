
import { configureStore } from '@reduxjs/toolkit'
import bibliotecaReducer from './bibliotecaSlice'

export const store = configureStore({
    reducer: {
        biblioteca: bibliotecaReducer,
    },
})
