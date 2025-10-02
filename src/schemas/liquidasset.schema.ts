import { z } from 'zod'

export const createLiquidAssetBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive"),
    name: z.string().min(1, "Name is required"),
    value: z.number().positive("Value must be positive").multipleOf(0.01),
    date: z.coerce.date().optional()
})

export const updateLiquidAssetBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive"),
    name: z.string().min(1, "Name is required").optional(),
    value: z.number().positive("Value must be positive").multipleOf(0.01).optional(),
    date: z.coerce.date().optional()
})

export const updateLiquidAssetParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteLiquidAssetParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteLiquidAssetBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive")
})

export const liquidAssetsFromSimulationQuery = z.object({
    simulationId: z.string().transform((val) => parseInt(val, 10))
})

export type LiquidAssetsFromSimulationQuery = z.infer<typeof liquidAssetsFromSimulationQuery>
export type CreateLiquidAssetBody = z.infer<typeof createLiquidAssetBody>
export type UpdateLiquidAssetBody = z.infer<typeof updateLiquidAssetBody>
export type UpdateLiquidAssetParams = z.infer<typeof updateLiquidAssetParams>
export type DeleteLiquidAssetParams = z.infer<typeof deleteLiquidAssetParams>
export type DeleteLiquidAssetBody = z.infer<typeof deleteLiquidAssetBody>
