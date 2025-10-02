import { z } from 'zod'

//////////////////////////////////////////////////////////////////
// creation and update schema
//////////////////////////////////////////////////////////////////

// simulations POST
export const createSimulationBody = z.object({
    name: z.string().min(1, "Name is required"),
    start_date: z.iso.datetime().optional().default(new Date().toISOString()),
    userId: z.number().int().positive("User ID must be positive"),
    parentId: z.number().int().positive("Parent ID must be positive").optional()
})

// simulations/:id PUT
export const updateSimulationBody = createSimulationBody.partial()
export const updateSimulationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/:id DELETE
export const deleteSimulationParam = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/:id/duplicate GET
export const duplicateSimulationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/user/:id GET
export const getSimulationsFromUserQuery = z.object({
    userId: z.number().int().min(1, "User ID must be a positive integer")
})

export type CreateSimulationBody = z.infer<typeof createSimulationBody>

export type UpdateSimulationParams = z.infer<typeof updateSimulationParams>
export type UpdateSimulationBody = z.infer<typeof updateSimulationBody>

export type DeleteSimulationParams = z.infer<typeof deleteSimulationParam>

export type DuplicateSimulationParams = z.infer<typeof duplicateSimulationParams>

export type GetSimulationsFromUserQuery = z.infer<typeof getSimulationsFromUserQuery>
