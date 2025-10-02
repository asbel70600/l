import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { type Allocation } from '@/prisma/generated'
import { allocationService } from '../services/crud_allocation.service'
import {
    type CreateAllocationBody,
    type UpdateAllocationBody,
    type UpdateAllocationParams,
    type DeleteAllocationParams,
    type AllocationsFromUserQuery,
    type DuplicateAllocationParams,
    type DuplicateAllocationBody
} from '../schemas/allocation.schema'
import { createAllocationDocs, deleteAllocationDocs, duplicateAllocationDocs, getAllocationsByUserDocs, updateAllocationDocs } from 'docs/allocation.doc'

type FromUser = { Querystring: AllocationsFromUserQuery, Reply: Allocation[] | { message: String } };
type Create = { Body: CreateAllocationBody, Reply: Allocation | { message: String } };
type Update = { Params: UpdateAllocationParams, Body: UpdateAllocationBody, Reply: Allocation | { message: String } };
type Delete = { Params: DeleteAllocationParams, Reply: Allocation | { message: String } };
type Duplicate = { Params: DuplicateAllocationParams, Body: DuplicateAllocationBody, Reply: Allocation | { message: String } };

export default async function allocationRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '/',
        { schema: getAllocationsByUserDocs },
        async (request, reply) => {
            const result = await allocationService.getByUserId(request.query.userId)
            if (!result) return reply.code(404)
            return result
        })

    server.post<Create>(
        '/',
        { schema: createAllocationDocs },
        async (request, reply) => {
            const result = await allocationService.create(request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create allocation' })
            return result
        })

    server.put<Update>(
        '/:id',
        { schema: updateAllocationDocs },
        async (request, reply) => {
            const result = await allocationService.update(request.params.id, request.body)
            if (!result) return reply.code(404).send({ message: 'Allocation not found' })
            return result
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteAllocationDocs },
        async (request, reply) => {
            const result = await allocationService.delete(request.params.id)
            if (!result) return reply.code(404).send({ message: 'Allocation not found' })
            return reply.code(204).send()
        })

    server.post<Duplicate>(
        '/:id/duplicate',
        { schema: duplicateAllocationDocs },
        async (request, reply) => {
            const result = await allocationService.duplicateWithID(request.params.id, request.body)
            if (!result) return reply.code(404).send({ message: 'Allocation not found' })
            return result
        })
}
