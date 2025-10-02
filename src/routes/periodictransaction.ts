import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import {
    type CreatePeriodicTransactionBody,
    type UpdatePeriodicTransactionBody,
    type DeletePeriodicTransactionParams,
    type UpdatePeriodicTransactionParams
} from '@/schemas/periodictransaction.chema'
import { periodicTransactionService } from '../services/crud_periodictransaction.service'
import { type PeriodicTransaction } from '@/prisma/generated'
import {
    createPeriodicTransactionDocs,
    deletePeriodicTransactionDocs,
    updatePeriodicTransactionDocs
} from 'docs/periodictransaction.doc'

export default async function periodicTransactionRoutes(fastify: FastifyInstance): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    // GET by simulation
    server.get<{ Querystring: { simulationId: number }, Reply: PeriodicTransaction[] }>(
        '/',
        async (request, reply) => {
            const result = await periodicTransactionService.getBySimulation(request.query.simulationId)
            return result
        })

    // TODO: fix transaction creation
    server.post<{ Body: CreatePeriodicTransactionBody, Reply: PeriodicTransaction | { message: string } }>(
        '/',
        { schema: createPeriodicTransactionDocs },
        async (request, reply) => {
            const result = await periodicTransactionService.create(request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create periodic transaction' })
            return result
        })

    // UPDATE
    server.put<{ Params: UpdatePeriodicTransactionParams, Body: UpdatePeriodicTransactionBody, Reply: PeriodicTransaction | { message: string } }>(
        '/:id',
        { schema: updatePeriodicTransactionDocs },
        async (request, reply) => {
            const result = await periodicTransactionService.update(
                Number(request.params.id),
                request.body
            )
            if (!result) return reply.code(404).send({ message: 'Periodic transaction not found' })
            return result
        })

    // DELETE
    server.delete<{ Params: DeletePeriodicTransactionParams, Reply: { message: string } }>(
        '/:id',
        { schema: deletePeriodicTransactionDocs },
        async (request, reply) => {
            await periodicTransactionService.delete(
                Number(request.params.id),
                request.params.simulationId
            )
            return reply.code(204).send()
        })
}

