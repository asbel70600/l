import fastify from 'fastify'
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod'
import swaggerUI from '@fastify/swagger-ui'
import swagger from '@fastify/swagger'

export const app = fastify({
    logger: true
}).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

await app.register(swagger, {
    openapi: {
        openapi: '3.0.0',
        info: {
            title: 'Financial Planning API',
            description: 'API for managing financial simulations, allocations, and transactions',
            version: '1.0.0'
        },
        servers: [
            {
                url: 'http://localhost:8080',
                description: 'Development server'
            }
        ],
        tags: [
            { name: 'users', description: 'User management' },
            { name: 'simulations', description: 'Simulation operations' },
            { name: 'allocations', description: 'Allocation management' },
            { name: 'financials', description: 'Financial records' },
            { name: 'real-estate', description: 'Real estate investments' },
            { name: 'transactions', description: 'Transaction management' },
            { name: 'periodic-transactions', description: 'Periodic transaction schedules' },
            { name: 'insurances', description: 'Insurance policies' }
        ]
    }
})

// Register Swagger UI
await app.register(swaggerUI, {
    routePrefix: '/docs',
    uiConfig: {
        docExpansion: 'list',
        deepLinking: false
    },
    staticCSP: true
})
