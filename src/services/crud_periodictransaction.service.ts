import { prisma } from '@/config/lib/prisma'
import {
    type CreatePeriodicTransactionBody,
    type UpdatePeriodicTransactionBody
} from '@/schemas/periodictransaction.chema'
import { type PeriodicTransaction } from '@/prisma/generated'
import { Decimal } from 'generated/client/runtime/library'

class PeriodicTransactionService {

    async create(data: CreatePeriodicTransactionBody): Promise<PeriodicTransaction | null> {
        const { simulationId, ...txData } = data

        const periodicTx = await prisma.periodicTransaction.create({
            data: {
                frequency: txData.frequency,
                start_date: new Date(txData.start_date),
                end_date: txData.end_date ? new Date(txData.end_date) : undefined,
                transaction: {
                    create: {
                        type: txData.type,
                        value: Decimal(txData.value),
                        date: new Date(txData.date)
                    }
                }
            }
        })

        if (!periodicTx) return null

        await prisma.periodicTransaction_Simulation.create({
            data: {
                simulationId,
                periodicTransactionId: periodicTx.id
            }
        }).catch(() => null)

        return periodicTx
    }

    async update(id: number, data: UpdatePeriodicTransactionBody): Promise<PeriodicTransaction | null> {
        const { simulationId, ...txData } = data

        // get old transaction
        const oldTx = await prisma.periodicTransaction.findUnique({
            where: { id }
        })
        if (!oldTx) return null

        // delete old join
        await prisma.periodicTransaction_Simulation.delete({
            where: {
                simulationId_periodicTransactionId: {
                    simulationId,
                    periodicTransactionId: oldTx.id
                }
            }
        }).catch(() => null)

        // create new copy
        const newTx = await prisma.periodicTransaction.create({
            data: txData
        }).catch(() => null)

        if (!newTx) return null

        await prisma.periodicTransaction_Simulation.create({
            data: {
                simulationId,
                periodicTransactionId: newTx.id
            }
        }).catch(() => null)

        return newTx
    }

    async delete(id: number, simulationId: number): Promise<boolean> {
        await prisma.periodicTransaction_Simulation.delete({
            where: {
                simulationId_periodicTransactionId: {
                    simulationId,
                    periodicTransactionId: id
                }
            }
        }).catch(() => null)

        return true
    }

    async getBySimulation(simulationId: number): Promise<PeriodicTransaction[]> {
        const results = await prisma.periodicTransaction_Simulation.findMany({
            where: { simulationId },
            include: { periodicTransaction: true }
        })

        return results.map(r => r.periodicTransaction)
    }
}

export const periodicTransactionService = new PeriodicTransactionService()

