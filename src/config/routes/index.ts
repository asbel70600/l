import type { FastifyInstance } from 'fastify'
import simulationRoutes from '@/routes/simulation'
import financialRoutes from '@/routes/liquidasset'
import insuranceRoutes from '@/routes/insurance'
import periodicTransactionRoutes from '@/routes/periodictransaction'
import realStateRoutes from '@/routes/property'
import transactionRoutes from '@/routes/transaction'




export default async function routes(fastify: FastifyInstance) {
    await fastify.register(simulationRoutes, { prefix: '/simulations' })
    await fastify.register(insuranceRoutes, { prefix: '/insurances' })

    await fastify.register(financialRoutes, { prefix: '/asset' })
    await fastify.register(realStateRoutes, { prefix: '/property' })

    await fastify.register(periodicTransactionRoutes, { prefix: '/periodictransactions' })
    await fastify.register(transactionRoutes, { prefix: '/transactions' })
}
