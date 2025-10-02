import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import {
    type GetTransactionFromSimulationQuery,
    type CreateTransactionBody,
    type UpdateTransactionBody,
    type UpdateTransactionParams,
    type DeleteTransactionParams,
    type UpdateTransactionQuery,
    type DeleteTransactionQuery,
} from '@/schemas/transaction.schema'
import { transactionService } from '../services/crud_transaction.service'
import { type Transaction } from '@/prisma/generated'
import {
    getTransactionsFromSimulationDocs,
    createTransactionDocs,
    updateTransactionDocs,
    deleteTransactionDocs
} from 'docs/transaction.doc'

export default async function transactionRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromSimulation = { Querystring: GetTransactionFromSimulationQuery, Reply: Transaction[] | { message: string } }
    type Create = { Body: CreateTransactionBody, Reply: Transaction | { message: string } }
    type Update = { Params: UpdateTransactionParams, Body: UpdateTransactionBody, Querystring: UpdateTransactionQuery, Reply: Transaction | { message: string } }
    type Delete = { Params: DeleteTransactionParams, Querystring: DeleteTransactionQuery, Body: { simulationId: number }, Reply: void | { message: string } }

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromSimulation>(
        '/',
        { schema: getTransactionsFromSimulationDocs },
        async (request, reply) => {
            const result = await transactionService.getBySimulation(request.query.simulationId)
            if (!result || result.length === 0) {
                return reply.code(404).send({ message: 'No transactions found' })
            }
            return result
        })

    server.post<Create>(
        '/',
        { schema: createTransactionDocs },
        async (request, reply) => {
            const result = await transactionService.create(request.body.simulationId, request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create transaction' })
            return reply.code(201).send(result)
        })

    server.put<Update>(
        '/:transactionId',
        { schema: updateTransactionDocs },
        async (request, reply) => {
            const result = await transactionService.update(
                request.params.id,
                request.query.simulationId,
                request.body
            )
            if (!result) return reply.code(404).send({ message: 'Transaction not found' })
            return result
        })

    server.delete<Delete>(
        '/:transactionId',
        { schema: deleteTransactionDocs },
        async (request, reply) => {
            const success = await transactionService.delete(request.query.simulationId, request.params.id)
            if (!success) return reply.code(404).send({ message: 'Transaction relationship not found' })
            return reply.code(204).send()
        })
}

