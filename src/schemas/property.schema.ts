import { z } from 'zod'

// Financing schema (nested object)
export const propertyFinancingSchema = z.object({
    totalValue: z.number().positive("Total value must be positive").multipleOf(0.01),
    installments: z.number().int().positive("Number of installments must be positive"),
    interest: z.number().positive("Interest rate must be positive").multipleOf(0.01),
    downPayment: z.number().nonnegative("Down payment cannot be negative").multipleOf(0.01)
})

// ---------------- CREATE ----------------
export const createPropertyBody = z.object({
    simulationId: z.number().int().positive("simulationId is required"),
    name: z.string().min(1, "Name is required"),
    value: z.number().positive("Value must be positive").multipleOf(0.01),
    date: z.coerce.date().optional(),
    financing: propertyFinancingSchema.optional()
})

// ---------------- UPDATE ----------------
// update requires simulationId because update is simulation-scoped (we'll clone)
export const updatePropertyBody = z.object({
    simulationId: z.number().int().positive("simulationId is required"),
    name: z.string().min(1).optional(),
    value: z.number().positive().multipleOf(0.01).optional(),
    date: z.coerce.date().optional(),
    financing: propertyFinancingSchema.optional()
})

export const updatePropertyParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

// ---------------- DELETE ----------------
// delete needs simulation context to remove only the join row
export const deletePropertyParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10)),
    simulationId: z.string().transform((val) => parseInt(val, 10))
})

export const propertiesFromSimulationQuery = z.object({
    simulationId: z.string().transform((val) => parseInt(val, 10))
})

export type PropertyFinancing = z.infer<typeof propertyFinancingSchema>
export type PropertiesFromSimulationQuery = z.infer<typeof propertiesFromSimulationQuery>
export type CreatePropertyBody = z.infer<typeof createPropertyBody>
export type UpdatePropertyBody = z.infer<typeof updatePropertyBody>
export type UpdatePropertyParams = z.infer<typeof updatePropertyParams>
export type DeletePropertyParams = z.infer<typeof deletePropertyParams>

