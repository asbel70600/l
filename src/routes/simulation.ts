import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { simulationService } from '@/services/crud_simulation.service'
import {
    type UpdateSimulationBody,
    type UpdateSimulationParams,
    type DeleteSimulationParams,
    type GetSimulationsFromUserQuery,
    type DuplicateSimulationParams,
} from '@/schemas/simulation.schema'

import type { Simulation } from '@/prisma/generated'
import { createSimulationDocs, deleteSimulationDocs, getSimulationsByUserDocs, updateSimulationDocs } from 'docs/simulation.doc'

type FromUser = { Querystring: GetSimulationsFromUserQuery, Reply: Simulation[] | null }
type Edit = { Params: UpdateSimulationParams, Body: UpdateSimulationBody, Reply: Simulation | null }
type Delete = { Params: DeleteSimulationParams, Reply: void | null }
type Duplicate = { Params: DuplicateSimulationParams, Reply: Simulation | null }

export default async function simulationRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '',
        { schema: getSimulationsByUserDocs },
        async (request) => {
            return await simulationService.getAllByUserId(request.query.userId)
        }
    )

    server.post<Duplicate>(
        '/:id/duplicate',
        { schema: createSimulationDocs },
        async (request) => {
            return await simulationService.duplicateWithID(request.params.id)
        }
    )

    server.put<Edit>(
        '/:id',
        { schema: updateSimulationDocs },
        async (request) => {
            return await simulationService.update(request.params.id, request.body)
        }
    )

    server.delete<Delete>(
        '/:id',
        { schema: deleteSimulationDocs },
        async (request, reply) => {
            const result = await simulationService.delete(request.params.id)
            if (!result) {
                return reply.code(404).send({ message: 'Simulation not found' })
            }
            return reply.code(204).send()
        }
    )
}
