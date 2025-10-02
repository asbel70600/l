import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { getTransactionsFromSimulationDocs } from 'docs/transaction.doc';
import type { GetProjectionParams, GetProjectionQuery, GetProjectionResponse } from '@/schemas/projection.schema';
import { projectionService } from '@/services/projection.service';
import { prisma } from '@/config/lib/prisma';

export default async function transactionRoutes(fastify: FastifyInstance & { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type Projection = { Params: GetProjectionParams, Querystring: GetProjectionQuery, Reply: GetProjectionResponse };

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    function recordToArray(record: Record<number, number>): Array<{ year: number; value: number }> {
        return Object.entries(record).map(([year, value]) => ({
            year: Number(year),
            value: value
        }))
    }

    server.get<Projection>(
        '/:id',
        { schema: getTransactionsFromSimulationDocs },
        async (request, reply) => {
            const simulation = await prisma.simulation.findUnique({
                where: { id: request.params.id },
                include: {
                    parent: true
                }
            })

            if (!simulation) {
                return reply.code(404)
            }

            if (!simulation.parentId) {
                return reply.code(404)
            }


            const currentId = simulation?.id
            const originalId = simulation?.parent?.id

            if (!currentId || !originalId) return reply.code(404)

            // Get projections for both simulations
            const currentSituation = await projectionService.getProjection(simulation.id, request.query.status)
            const originalPlan = await projectionService.getProjection(simulation.parentId, request.query.status)

            if (!currentSituation) return reply.code(404)
            if ('message' in currentSituation) return reply.code(403)
            if ('message' in originalPlan) return reply.code(403)

            const allYears = new Set([
                ...Object.keys(originalPlan).map(Number),
                ...Object.keys(currentSituation).map(Number)
            ])

            const ids = {
                currentSituation: currentId,
                originalPlan: originalId,
            }

            const data = Array.from(allYears)
                .sort((a, b) => a - b)
                .map(year => ({
                    year,
                    originalPlan: originalPlan[year] ?? 0,
                    currentSituation: currentSituation[year] ?? 0
                }))

            return {
                ids,
                data
            }


        })
}
