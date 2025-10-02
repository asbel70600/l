import { app } from '@/config/app.js'
import routes from '@/config/routes/index.js'
import { prisma } from '@/config/lib/prisma.js'

// Register routes
app.register(routes, { prefix: '/api' })

// Your existing ping route
app.get('/ping', async (request, reply) => {
    return 'pong'
})

app.listen({ port: 8080, host: '0.0.0.0' }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})
