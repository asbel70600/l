import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { propertyService } from '@/services/crud_property.service'
import {
    type PropertiesFromSimulationQuery,
    type CreatePropertyBody,
    type UpdatePropertyBody,
    type UpdatePropertyParams,
    type DeletePropertyParams
} from '@/schemas/property.schema'
import type { Property } from '@/prisma/generated'
import {
    createPropertyDocs,
    deletePropertyDocs,
    getPropertiesByUserDocs,
    updatePropertyDocs
} from 'docs/property.doc'

type FromSimulation = { Querystring: PropertiesFromSimulationQuery, Reply: Property[] | { error: string } }
type Create = { Body: CreatePropertyBody, Reply: Property | { error: string } }
type Update = { Params: UpdatePropertyParams, Body: UpdatePropertyBody, Reply: Property | { error: string } }
type Delete = { Params: DeletePropertyParams, Reply: void | { error: string } }

export default async function propertyRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromSimulation>(
        '/',
        { schema: getPropertiesByUserDocs },
        async (request, reply) => {
            const result = await propertyService.getBySimulationId(request.query.simulationId)
            if (!result) return reply.code(404).send({ error: 'No properties found for simulation' })
            return result
        })

    server.post<Create>(
        '/',
        { schema: createPropertyDocs },
        async (request, reply) => {
            const result = await propertyService.create(request.body)
            if (!result) return reply.code(400).send({ error: 'Failed to create property' })
            return reply.code(201).send(result)
        })

    server.put<Update>(
        '/:id',
        { schema: updatePropertyDocs },
        async (request, reply) => {
            const result = await propertyService.update(request.params.id, request.body)
            if (!result) return reply.code(404).send({ error: 'Property not found for this simulation' })
            return result
        })

    // delete route accepts /:id/:simulationId (so request.params contains both values)
    server.delete<Delete>(
        '/:id/:simulationId',
        { schema: deletePropertyDocs },
        async (request, reply) => {
            const result = await propertyService.delete(request.params.id, request.params.simulationId)
            if (!result) return reply.code(404).send({ error: 'Property not found in this simulation' })
            return reply.code(204).send()
        })
}

