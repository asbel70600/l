import { z } from 'zod'

export const insuranceTypeSchema = z.enum(['LIFE', 'DISABILITY'])
export type InsuranceType = z.infer<typeof insuranceTypeSchema>

export const createInsuranceBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive"),
    name: z.string(),
    type: insuranceTypeSchema,
    premium: z.number().positive("Premium must be positive").multipleOf(0.01),
    insured_value: z.number().positive("Insured value must be positive").multipleOf(0.01),
    start_date: z.coerce.date(),
    end_date: z.coerce.date().optional()
})

export const updateInsuranceBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive"),
    name: z.string().optional(),
    type: insuranceTypeSchema.optional(),
    premium: z.number().positive("Premium must be positive").multipleOf(0.01).optional(),
    insured_value: z.number().positive("Insured value must be positive").multipleOf(0.01).optional(),
    start_date: z.coerce.date().optional(),
    end_date: z.coerce.date().optional()
})

export const updateInsuranceParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteInsuranceParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteInsuranceBody = z.object({
    simulationId: z.number().int().positive("Simulation ID must be positive")
})

export const insurancesFromSimulationQuery = z.object({
    simulationId: z.string().transform((val) => parseInt(val, 10))
})

export type InsurancesFromSimulationQuery = z.infer<typeof insurancesFromSimulationQuery>
export type CreateInsuranceBody = z.infer<typeof createInsuranceBody>
export type UpdateInsuranceBody = z.infer<typeof updateInsuranceBody>
export type UpdateInsuranceParams = z.infer<typeof updateInsuranceParams>
export type DeleteInsuranceParams = z.infer<typeof deleteInsuranceParams>
export type DeleteInsuranceBody = z.infer<typeof deleteInsuranceBody>
