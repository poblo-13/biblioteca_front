
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ApolloProvider } from '@apollo/client/react'

import { store } from './store/store'
import client from './apollo/client'
import App from './App.jsx'
import './index.css'

async function iniciarAplicacion() {

  const { worker } = await import('./mocks/browser')

  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  })


  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <App />
          </BrowserRouter>
        </ApolloProvider>
      </Provider>
    </StrictMode>,
  )
}

iniciarAplicacion()
