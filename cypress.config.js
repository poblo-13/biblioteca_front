
import { defineConfig } from 'cypress'
import registerCodeCoverageTasks from '@cypress/code-coverage/task'

export default defineConfig({
    e2e: {
        baseUrl: 'http://localhost:5173',

        supportFile: 'cypress/support/e2e.js',

        specPattern: 'cypress/e2e/**/*.cy.js',

        setupNodeEvents(on, config) {
            registerCodeCoverageTasks(on, config)

            return config
        },
    },
})
