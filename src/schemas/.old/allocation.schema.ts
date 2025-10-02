import { z } from 'zod'

export const createAllocationBody = z.object({
    name: z.string(),
    value: z.number().positive("Value must be positive").multipleOf(0.01)
})

export const updateAllocationBody = createAllocationBody.partial()
export const updateAllocationParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteAllocationParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const allocationsFromUserQuery = z.object({
    userId: z.string().transform((val) => parseInt(val, 10))
})

export const duplicateAllocationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

export const duplicateAllocationBody = z.object({
    name: z.string(),
    value: z.number().positive("Value must be positive").multipleOf(0.01)
})


export type AllocationsFromUserQuery = z.infer<typeof allocationsFromUserQuery>

export type CreateAllocationBody = z.infer<typeof createAllocationBody>

export type UpdateAllocationBody = z.infer<typeof updateAllocationBody>
export type UpdateAllocationParams = z.infer<typeof updateAllocationParams>

export type DeleteAllocationParams = z.infer<typeof deleteAllocationParams>

export type DuplicateAllocationParams = z.infer<typeof duplicateAllocationParams>
export type DuplicateAllocationBody = z.infer<typeof duplicateAllocationBody>
