import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { type Insurance } from '@/prisma/generated'
import { insuranceService } from '../services/crud_insurance.service'
import {
    type CreateInsuranceBody,
    type UpdateInsuranceBody,
    type UpdateInsuranceParams,
    type DeleteInsuranceParams,
    type DeleteInsuranceBody,
    type InsurancesFromSimulationQuery
} from '@/schemas/insurance.schema'
import { createInsuranceDocs, deleteInsuranceDocs, getInsurancesBySimulationDocs, updateInsuranceDocs } from 'docs/insurance.doc'

export default async function insuranceRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromSimulation = { Querystring: InsurancesFromSimulationQuery, Reply: Insurance[] | { message: string } };
    type Create = { Body: CreateInsuranceBody, Reply: Insurance | { message: string } };
    type Update = { Params: UpdateInsuranceParams, Body: UpdateInsuranceBody, Reply: Insurance | { message: string } };
    type Delete = { Params: DeleteInsuranceParams, Body: DeleteInsuranceBody, Reply: void | { message: string } };

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromSimulation>(
        '/',
        { schema: getInsurancesBySimulationDocs },
        async (request, reply) => {
            const result = await insuranceService.getBySimulationId(request.query.simulationId)
            if (!result) return reply.code(404).send({ message: 'No insurances found' })
            return result
        })

    server.post<Create>(
        '/',
        { schema: createInsuranceDocs },
        async (request, reply) => {
            const result = await insuranceService.create(request.body.simulationId, request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create insurance' })
            return reply.code(201).send(result)
        })

    server.put<Update>(
        '/:id',
        { schema: updateInsuranceDocs },
        async (request, reply) => {
            const result = await insuranceService.update(
                request.body.simulationId,
                request.params.id,
                request.body
            )
            if (!result) return reply.code(404).send({ message: 'Insurance not found' })
            return result
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteInsuranceDocs },
        async (request, reply) => {
            const success = await insuranceService.delete(request.body.simulationId, request.params.id)
            if (!success) return reply.code(404).send({ message: 'Insurance relationship not found' })
            return reply.code(204).send()
        })
}
