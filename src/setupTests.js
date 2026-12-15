
import '@testing-library/jest-dom'
import { TextEncoder, TextDecoder } from 'node:util'

// Habilitar APIs de Node.js necesarias para React Router
globalThis.TextEncoder = TextEncoder
globalThis.TextDecoder = TextDecoder
