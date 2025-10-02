import { prisma } from '@/config/lib/prisma'
import type { CreateSimulationBody, UpdateSimulationBody } from '@/schemas/simulation.schema'
import type { Simulation, SimulationType } from '@/prisma/generated'

export const simulationService = {
    async getAll(): Promise<Simulation[]> {
        return prisma.simulation.findMany().catch(() => [])
    },

    async getById(id: number): Promise<Simulation | null> {
        return prisma.simulation.findUnique({
            where: { id }
        }).catch(() => null)
    },

    async create(data: CreateSimulationBody): Promise<Simulation | null> {
        return prisma.simulation.create({
            data: {
                name: data.name,
                start_date: data.start_date ? new Date(data.start_date) : new Date(),
                type: 'SAVE' as SimulationType,
                userId: data.userId,
                ...(data.parentId ? { parentId: data.parentId } : {})
            }
        }).catch(() => null)
    },

    async update(id: number, data: UpdateSimulationBody): Promise<Simulation | null> {
        const updateData: Partial<Simulation> = {}

        if (data.name !== undefined) updateData.name = data.name
        if (data.start_date !== undefined) updateData.start_date = new Date(data.start_date)
        if (data.userId !== undefined) updateData.userId = data.userId
        if (data.parentId !== undefined) updateData.parentId = data.parentId

        return prisma.simulation.update({
            where: { id },
            data: updateData
        }).catch(() => null)
    },

    async delete(id: number): Promise<Simulation | null> {
        return prisma.simulation.delete({
            where: { id }
        }).catch(() => null)
    },

    async getAllByUserId(userId: number): Promise<Simulation[]> {
        return prisma.simulation.findMany({
            where: { userId },
            orderBy: { start_date: 'desc' }
        }).catch(() => [])
    },

    async duplicateWithID(id: number): Promise<Simulation | null> {
        try {
            const original = await prisma.simulation.findUnique({
                where: { id },
                include: {
                    transactions: true,
                    insurances: true
                }
            })
            if (!original) return null

            return await prisma.$transaction(async (tx) => {
                const copy = await tx.simulation.create({
                    data: {
                        name: `Copy of ${original.name}`,
                        start_date: original.start_date,
                        type: original.type,
                        userId: original.userId,
                        parentId: original.id,
                    }
                })

                if (original.transactions.length > 0) {
                    await tx.transaction_Simulation.createMany({
                        data: original.transactions.map(t => ({
                            simulationId: copy.id,
                            transactionId: t.transactionId
                        }))
                    })
                }

                if (original.insurances.length > 0) {
                    await tx.insurance_Simulation.createMany({
                        data: original.insurances.map(i => ({
                            simulationId: copy.id,
                            insuranceId: i.insuranceId
                        }))
                    })
                }

                return copy
            })
        } catch {
            return null
        }
    }
}

