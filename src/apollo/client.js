
import {
    ApolloClient,
    HttpLink,
    InMemoryCache,
} from '@apollo/client'

const client = new ApolloClient({
    link: new HttpLink({
        uri: `${import.meta.env.BASE_URL}graphql`,
    }),
    cache: new InMemoryCache(),
})

export default client
