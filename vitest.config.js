import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        include: ['src/mocks/**/*.integration.js'],
        environment: 'node',
    },
})
