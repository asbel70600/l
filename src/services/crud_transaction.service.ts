import { prisma } from '@/config/lib/prisma'
import {
    type CreateTransactionBody,
    type UpdateTransactionBody
} from '@/schemas/transaction.schema'
import { type Transaction } from '@/prisma/generated'

class TransactionService {
    /**
     * Create a transaction and link it to the given simulation.
     */
    async create(simulationId: number, data: CreateTransactionBody): Promise<Transaction | null> {
        const transaction = await prisma.transaction.create({
            data: {
                type: data.type,
                value: data.value,
                date: data.date
            }
        }).catch(() => null)

        if (!transaction) return null

        await prisma.transaction_Simulation.create({
            data: {
                simulationId,
                transactionId: transaction.id
            }
        }).catch(() => null)

        return transaction
    }

    /**
     * Copy-on-write update:
     * - Find the old transaction
     * - Unlink it from the simulation
     * - Create a new transaction with updated fields
     * - Link the new copy to the simulation
     */
    async update(simulationId: number, transactionId: number, data: UpdateTransactionBody): Promise<Transaction | null> {
        const oldTx = await prisma.transaction.findUnique({
            where: { id: transactionId }
        })
        if (!oldTx) return null

        // unlink old relation
        await prisma.transaction_Simulation.delete({
            where: {
                simulationId_transactionId: {
                    simulationId,
                    transactionId: oldTx.id
                }
            }
        }).catch(() => null)

        // create a new copy (merge old data with new partial updates)
        const newTx = await prisma.transaction.create({
            data: {
                type: data.type ?? oldTx.type,
                value: data.value ?? oldTx.value,
                date: data.date ?? oldTx.date
            }
        }).catch(() => null)

        if (!newTx) return null

        // link new transaction to simulation
        await prisma.transaction_Simulation.create({
            data: {
                simulationId,
                transactionId: newTx.id
            }
        }).catch(() => null)

        return newTx
    }

    /**
     * Delete relation only: unlink transaction from simulation.
     */
    async delete(simulationId: number, transactionId: number): Promise<boolean> {
        const result = await prisma.transaction_Simulation.delete({
            where: {
                simulationId_transactionId: {
                    simulationId,
                    transactionId
                }
            }
        }).catch(() => null)

        return !!result
    }

    /**
     * Get all transactions linked to a simulation.
     */
    async getBySimulation(simulationId: number): Promise<Transaction[]> {
        const results = await prisma.transaction_Simulation.findMany({
            where: { simulationId },
            include: { transaction: true }
        })

        return results.map(r => r.transaction)
    }
}

export const transactionService = new TransactionService()

