import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { type LiquidAsset } from '@/prisma/generated'
import { createAssetDocs, deleteAssetDocs, getAssetsBySimulationDocs, updateAssetDocs } from '@/docs/liquidasset.doc'
import type {
    LiquidAssetsFromSimulationQuery,
    CreateLiquidAssetBody,
    DeleteLiquidAssetParams,
    DeleteLiquidAssetBody,
    UpdateLiquidAssetBody,
    UpdateLiquidAssetParams
} from '@/schemas/liquidasset.schema'
import { liquidAssetService } from '@/services/crud_liquidasset.service'

export default async function liquidAssetRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromSimulation = { Querystring: LiquidAssetsFromSimulationQuery, Reply: LiquidAsset[] | { message: string } }
    type Create = { Body: CreateLiquidAssetBody, Reply: LiquidAsset | { message: string } }
    type Update = { Params: UpdateLiquidAssetParams, Body: UpdateLiquidAssetBody, Reply: LiquidAsset | { message: string } }
    type Delete = { Params: DeleteLiquidAssetParams, Body: DeleteLiquidAssetBody, Reply: void | { message: string } }

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromSimulation>(
        '/',
        { schema: getAssetsBySimulationDocs },
        async (request, reply) => {
            const result = await liquidAssetService.getBySimulationId(request.query.simulationId)
            if (!result) return reply.code(404).send({ message: 'No liquid assets found' })
            return result
        })

    server.post<Create>(
        '/',
        { schema: createAssetDocs },
        async (request, reply) => {
            const result = await liquidAssetService.create(request.body.simulationId, request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create liquid asset' })
            return reply.code(201).send(result)
        })

    server.put<Update>(
        '/:id',
        { schema: updateAssetDocs },
        async (request, reply) => {
            const result = await liquidAssetService.update(
                request.body.simulationId,
                request.params.id,
                request.body
            )
            if (!result) return reply.code(404).send({ message: 'Liquid asset not found' })
            return result
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteAssetDocs },
        async (request, reply) => {
            const success = await liquidAssetService.delete(request.body.simulationId, request.params.id)
            if (!success) return reply.code(404).send({ message: 'Liquid asset relationship not found' })
            return reply.code(204).send()
        })
}
