import { z } from "zod"

export const TransactionSchema = z.object({
    id: z.number().int().positive(),
    type: z.enum(["INCOME", "EXPENSE"]),
    value: z.string(),
    date: z.iso.datetime(),
})

export const getTransactionsQuerySchema = z.object({
    simulationId: z.number().int().positive(),
})
export const getTransactionsResponseSchema = z.array(TransactionSchema)

export const createTransactionBodySchema =
    TransactionSchema.omit({ id: true })
        .extend({ simulationId: z.number().int().positive() })

export const createTransactionResponseSchema = TransactionSchema

export const updateTransactionParamsSchema =
    z.object({ id: z.number().int().positive() })

export const updateTransactionBodySchema =
    TransactionSchema.partial()

export const updateTransactionQuery =
    z.object({ simulationId: z.number().int().positive() })

export const updateTransactionResponseSchema =
    TransactionSchema

export const deleteTransactionParamsSchema = z.object({
    id: z.number().int().positive(),
})


export const deleteTransactionQuery =
    z.object({ simulationId: z.number().int().positive() })


export const deleteTransactionResponseSchema = z.null()

export type Transaction = z.infer<typeof TransactionSchema>

export type GetTransactionFromSimulationQuery = z.infer<typeof getTransactionsQuerySchema>
export type GetTransactionFromSimulationResponse = z.infer<typeof getTransactionsResponseSchema>

export type CreateTransactionBody = z.infer<typeof createTransactionBodySchema>
export type CreateTransactionResponse = z.infer<typeof createTransactionResponseSchema>

export type UpdateTransactionParams = z.infer<typeof updateTransactionParamsSchema>
export type UpdateTransactionBody = z.infer<typeof updateTransactionBodySchema>
export type UpdateTransactionQuery = z.infer<typeof updateTransactionQuery>
export type UpdateTransactionResponse = z.infer<typeof updateTransactionResponseSchema>

export type DeleteTransactionParams = z.infer<typeof deleteTransactionParamsSchema>
export type DeleteTransactionResponse = z.infer<typeof deleteTransactionResponseSchema>
export type DeleteTransactionQuery = z.infer<typeof deleteTransactionQuery>
