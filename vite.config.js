
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import istanbul from 'vite-plugin-istanbul'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    istanbul({
      include: ['src/**/*.{js,jsx}'],
      exclude: [
        'node_modules/**',
        'src/**/*.test.{js,jsx}',
        'src/mocks/**',
        'src/setupTests.js',
      ],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
})
