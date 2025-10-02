import { z } from 'zod'
import { Frequency } from '@/prisma/generated' // Prisma enum

export const createPeriodicTransactionSchema = z.object({
    frequency: z.nativeEnum(Frequency),
    start_date: z.string().datetime(),
    end_date: z.string().datetime().optional(),
    type: z.enum(["INCOME", "EXPENSE"]),
    value: z.number(),
    date: z.iso.datetime(),
    // transactionId: z.number(),
    simulationId: z.number()   // NEW: parent simulation ID
})

export const updatePeriodicTransactionSchema = z.object({
    frequency: z.nativeEnum(Frequency),
    start_date: z.string().datetime(),
    end_date: z.string().datetime().optional(),
    transactionId: z.number(),
    simulationId: z.number()   // NEW: parent simulation ID
})

export const updatePeriodicTransactionParams = z.object({
    id: z.number(),
})

export const deletePeriodicTransactionSchema = z.object({
    id: z.number(),
    simulationId: z.number()   // NEW: parent simulation ID
})


export const getPeriodicTransactionFromSimulationQuery = z.object({
    id: z.number(),
    simulationId: z.number()   // NEW: parent simulation ID
})

// Types
export type CreatePeriodicTransactionBody = z.infer<typeof createPeriodicTransactionSchema>
export type UpdatePeriodicTransactionBody = z.infer<typeof updatePeriodicTransactionSchema>
export type UpdatePeriodicTransactionParams = z.infer<typeof updatePeriodicTransactionParams>
export type DeletePeriodicTransactionParams = z.infer<typeof deletePeriodicTransactionSchema>
export type GetPeriodicTransactionFromSimulationQuery = z.infer<typeof getPeriodicTransactionFromSimulationQuery>


